export async function getData(url) {
    try {
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();

            return data;

        } else {
            throw new Error(await response.text());
        }
    } catch (error) {
        console.error(error);
    }
}