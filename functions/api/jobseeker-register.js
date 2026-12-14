export async function onRequestPost(context) {
    const { request, env } = context;

    try {
        const data = await request.json();

        // Validate required fields
        const required = ['first_name', 'last_name', 'phone', 'email', 'locality', 'experience_years', 'previous_roles', 'availability', 'gdpr'];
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

        // Normalize arrays
        const license_categories = Array.isArray(data.license_categories) ? data.license_categories.join(', ') : (data.license_categories || '');
        const languages = Array.isArray(data.languages) ? data.languages.join(', ') : (data.languages || '');

        // Insert into D1
        const stmt = env.DB.prepare(`
            INSERT INTO jobseekers (
                first_name, last_name, phone, email, locality, experience_years,
                previous_roles, availability, license_categories, languages, preferences, gdpr
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        const result = await stmt.bind(
            data.first_name,
            data.last_name,
            data.phone,
            data.email,
            data.locality,
            parseInt(data.experience_years) || 0,
            data.previous_roles,
            data.availability,
            license_categories,
            languages,
            data.preferences || '',
            1
        ).run();

        console.log(`New jobseeker registration: ${data.first_name} ${data.last_name} (${data.email})`);

        return new Response(JSON.stringify({
            success: true,
            message: 'Înregistrare trimisă cu succes! Vă vom contacta în maximum 24 de ore cu detalii despre eveniment.',
            id: result.meta.last_row_id
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (err) {
        console.error('Jobseeker registration error:', err);
        return new Response(JSON.stringify({ error: 'Eroare internă. Vă rugăm să încercați din nou.' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}