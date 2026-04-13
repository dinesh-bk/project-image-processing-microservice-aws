import fs from "fs"
import { Jimp } from "jimp"

export async function filterImageFromURL(inputURL) {
    return new Promise(async (resolve, reject) => {
        try {
            const photo = await Jimp.read(inputURL)
            const outpath =
                "/tmp/filtered." + Math.floor(Math.random() * 2000) + ".jpg"

            photo.resize({ w: 256, h: 256 }).greyscale()

            await photo.write(outpath)

            resolve(outpath)
        } catch (error) {
            reject(error)
        }
    })
}

export async function deleteLocalFiles(files) {
    for (let file of files) {
        fs.unlinkSync(file)
    }
}

export async function validateImageURL(inputUrl) {
    try {
        // Structural and Protocol Validation
        const parsedUrl = new URL(inputUrl)
        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return {
                isValid: false,
                message:
                    "Invalid protocol. Only HTTP and HTTPS URLs are supported.",
            }
        }

        // Perform a HEAD request (downloads headers only, NOT the file)
        const response = await fetch(parsedUrl.href, { method: "HEAD" })

        if (!response.ok) {
            return {
                isValid: false,
                message: "URL is unreachable or returned an error.",
            }
        }

        // Check Content-Type (Must start with 'image/')
        const contentType = response.headers.get("content-type")
        if (!contentType || !contentType.startsWith("image/")) {
            return {
                isValid: false,
                message: "URL does not point to a valid image format.",
            }
        }

        // Check Content-Length (Prevent massive file downloads)
        const contentLength = response.headers.get("content-length")
        const MAX_SIZE_MB = 10
        const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024

        if (contentLength && parseInt(contentLength, 10) > MAX_SIZE_BYTES) {
            return {
                isValid: false,
                message: `Image is too large. Max size is ${MAX_SIZE_MB}MB.`,
            }
        }

        return { isValid: true }
    } catch (err) {
        // This will now catch both `new URL()` errors (bad format) and `fetch` network errors
        return {
            isValid: false,
            message: "Invalid URL format or network error.",
        }
    }
}
