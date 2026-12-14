export async function onRequestPost(context) {
    const { request, env } = context;

    try {
        const data = await request.json();

        // Validate required fields
        const required = ['company_name', 'cui', 'contact_name', 'contact_role', 'phone', 'email', 'country', 'activities', 'workers_needed', 'package', 'gdpr'];
        for (const field of required) {
            if (!data[field] || (Array.isArray(data[field]) && data[field].length === 0)) {
                return new Response(JSON.stringify({ error: `Câmp obligatoriu lipsă: ${field}` }), {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' }
                });
            }
        }

        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            return new Response(JSON.stringify({ error: 'Email invalid' }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Validate GDPR consent
        if (data.gdpr !== 1 && data.gdpr !== true && data.gdpr !== '1') {
            return new Response(JSON.stringify({ error: 'Consimțământul GDPR este obligatoriu' }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Normalize activities array
        const activities = Array.isArray(data.activities) ? data.activities.join(', ') : data.activities;

        // Insert into D1
        const stmt = env.DB.prepare(`
            INSERT INTO exhibitors (
                company_name, cui, contact_name, contact_role, phone, email,
                country, activities, workers_needed, package, message, gdpr
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        const result = await stmt.bind(
            data.company_name,
            data.cui,
            data.contact_name,
            data.contact_role,
            data.phone,
            data.email,
            data.country,
            activities,
            data.workers_needed,
            data.package,
            data.message || '',
            1
        ).run();

        // Send notification email (via fetch to Brevo or similar)
        // For now, just log
        console.log(`New exhibitor registration: ${data.company_name} (${data.email})`);

        return new Response(JSON.stringify({
            success: true,
            message: 'Înregistrare trimisă cu succes! Vă vom contacta în maximum 24 de ore.',
            id: result.meta.last_row_id
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (err) {
        console.error('Exhibitor registration error:', err);
        return new Response(JSON.stringify({ error: 'Eroare internă. Vă rugăm să încercați din nou.' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}