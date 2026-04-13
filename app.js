import express from "express"
import {
    filterImageFromURL,
    deleteLocalFiles,
    validateImageURL,
} from "./util/util.js"

// Init the express application
const app = express()

// Use the the json middleware instead of bodyparser
app.use(express.json())
//Parses incoming requests with a Content-Type: application/x-www-form-urlencoded header — the format used by HTML forms
app.use(express.urlencoded({ extended: true }))

// Root
app.get("/", (req, res) => {
    res.send("Image Processsing Microservice Logis is Ready!")
})

app.get("/filteredimage", async (req, res) => {
    const imgUrl = req.query.image_url

    if (!imgUrl) {
        return res.status(400).json({
            error: "Missing required search parameter: image_url",
            usage: "/filteredimage?image_url=URL_HERE",
        })
    }

    // Validate the URL (Format, Protocol, Size, and Content-Type)
    const validation = await validateImageURL(imgUrl)
    if (!validation.isValid) {
        return res.status(422).send({ error: validation.message })
    }

    try {
        // Process the image
        const filteredPath = await filterImageFromURL(imgUrl)
        // Send the file back to the client
        res.status(200).sendFile(filteredPath, (err) => {
            if (err) {
                res.status(500).send({
                    message: "error sending the file.",
                    error: err.message,
                })
            }

            // Delete the file after sending
            deleteLocalFiles([filteredPath])
        })
    } catch (error) {
        res.status(422).send({
            message: "Unable to process image. Check the URL.",
            error: error.message,
        })
    }
})

app.use((req, res) => {
    res.status(404).json({ message: "Resource you are looking is not found!" })
})

export default app
