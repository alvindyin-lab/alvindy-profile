
/* 01. Content mapping and validation */
(() => {
    const P = window.Portfolio;

    const groups = Object.freeze({
        profile: ['identity', 'profile'],
        education: ['educationInfo', 'education'],
        skills: ['skills'],
        experience: ['experience'],
        awards: ['awards'],
        certifications: ['certification', 'cert'],
        projects: ['projects'],
        settings: ['website', 'stats', 'navigation']
    });

    function split(data) {
        return Object.entries(groups).map(([section, keys]) => ({
            section,
            data: Object.fromEntries(
                keys.map(key => [key, data[key]])
            )
        }));
    }

    function merge(rows) {
        const result = {};

        for (const [section, keys] of Object.entries(groups)) {
            const part = rows.find(row => row.section === section)?.data;

            for (const key of keys) {
                if (!part || !Object.hasOwn(part, key)) {
                    throw new Error('Data tidak lengkap: ' + key);
                }

                result[key] = part[key];
            }
        }

        return result;
    }

    function validate(data) {
        if (
            typeof data.identity?.name !== 'string' ||
            !data.identity.name.trim()
        ) {
            throw new Error('Nama wajib diisi.');
        }

        P.utils.https(data.identity.linkedin);

        for (const v of [
            data.identity.photo,
            data.identity.cv,
            ...data.awards.flatMap(x => x.images || []),
            ...(data.certification.images || []),
            ...(data.certification.documents || []).map(x => x.src)
        ]) {
            P.utils.media(v);
        }

        for (const [key] of data.navigation) {
            if (!/^[a-z][a-z0-9-]*$/.test(key)) {
                throw new Error('ID navigasi tidak valid.');
            }
        }

        return data;
    }

    /* 02. Admin database access */

    async function load() {
        const { data, error } = await P.supabase.getClient()
            .rpc('get_admin_portfolio');

        if (error) throw error;

        return {
            content: validate(data.content),
            revision: data.revision,
            publishedAt: data.published_at
        };
    }

    /* 03. Public database access */

    async function loadPublic() {
        const { data, error } = await P.supabase.getClient()
            .rpc('get_public_portfolio');

        if (error) throw error;

        return validate(data);
    }

    /* 04. Atomic publication */

    async function publish(data, revision) {
        validate(data);

        if (
            typeof revision !== 'string' ||
            !/^[1-9][0-9]*$/.test(revision)
        ) {
            throw new Error('Revision publikasi tidak valid.');
        }

        const { data: result, error } = await P.supabase.getClient()
            .rpc('publish_portfolio_v2', {
                p_content: data,
                p_revision: revision
            });

        if (error) throw error;

        return result;
    }

    /* 05. Content service interface */

    P.content = Object.freeze({
        split,
        merge,
        validate,
        load,
        loadPublic,
        publish
    });
})();
