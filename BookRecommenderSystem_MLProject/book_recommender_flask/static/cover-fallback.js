const coverPlaceholder =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 600'%3E%3Crect width='400' height='600' fill='%23ececec'/%3E%3Ctext x='200' y='290' text-anchor='middle' font-family='sans-serif' font-size='24' fill='%23777777'%3ECover unavailable%3C/text%3E%3C/svg%3E";

async function findGoogleBooksCover(query) {
    const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
    );
    if (!response.ok) {
        throw new Error(`Google Books lookup failed: ${response.status}`);
    }

    const data = await response.json();
    const imageLinks = data.items?.find(
        (item) => item.volumeInfo?.imageLinks
    )?.volumeInfo.imageLinks;

    if (!imageLinks) {
        return null;
    }

    const coverUrl =
        imageLinks.extraLarge ||
        imageLinks.large ||
        imageLinks.medium ||
        imageLinks.thumbnail ||
        imageLinks.smallThumbnail;

    return coverUrl ? coverUrl.replace(/^http:/, "https:") : null;
}

document.querySelectorAll(".book-cover").forEach((image) => {
    image.addEventListener("error", async function handleCoverError() {
        if (this.dataset.fallback) {
            const fallbackUrl = this.dataset.fallback;
            this.dataset.fallback = "";
            this.src = fallbackUrl;
            return;
        }

        if (this.dataset.googleFallbackStarted) {
            this.removeEventListener("error", handleCoverError);
            this.src = coverPlaceholder;
            return;
        }

        this.dataset.googleFallbackStarted = "true";

        let coverUrl = null;
        for (const query of [
            `isbn:${this.dataset.isbn}`,
            `intitle:${this.dataset.title}`,
        ]) {
            try {
                coverUrl = await findGoogleBooksCover(query);
                if (coverUrl) {
                    break;
                }
            } catch (error) {
                console.warn("Book cover lookup failed.", error);
            }
        }

        if (coverUrl) {
            this.src = coverUrl;
            return;
        }

        console.warn(`No alternate cover found for ISBN ${this.dataset.isbn}.`);
        this.removeEventListener("error", handleCoverError);
        this.src = coverPlaceholder;
    });
});
