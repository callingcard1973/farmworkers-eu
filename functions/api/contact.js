export async function onRequestPost(context) {
    const { request, env } = context;

    try {
        const data = await request.json();

        // Validate required fields
        const required = ['name', 'email', 'subject', 'message', 'gdpr'];
        for (const field of required) {
            if (!data[field]) {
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

        // Insert into D1
        const stmt = env.DB.prepare(`
            INSERT INTO contacts (name, email, subject, message)
            VALUES (?, ?, ?, ?)
        `);

        const result = await stmt.bind(
            data.name,
            data.email,
            data.subject,
            data.message
        ).run();

        console.log(`New contact message: ${data.name} (${data.email}) - ${data.subject}`);

        return new Response(JSON.stringify({
            success: true,
            message: 'Mesaj trimis cu succes! Vă vom răspunde în maximum 24 de ore.',
            id: result.meta.last_row_id
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (err) {
        console.error('Contact form error:', err);
        return new Response(JSON.stringify({ error: 'Eroare internă. Vă rugăm să încercați din nou.' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}