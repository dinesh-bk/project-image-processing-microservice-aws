import {
  filterImageFromURL,
  deleteLocalFiles,
  validateImageURL,
} from '../util/util.js';

export const filterImage = async (req, res) => {
  const imgUrl = req.query.image_url;

  if (!imgUrl) {
    return res.status(400).json({
      error: 'Missing required search parameter: image_url',
      usage: '/filteredimage?image_url=URL_HERE',
    });
  }

  // Validate the URL (Format, Protocol, Size, and Content-Type)
  const validation = await validateImageURL(imgUrl);
  if (!validation.isValid) {
    return res.status(422).send({ error: validation.message });
  }

  try {
    // Process the image
    const filteredPath = await filterImageFromURL(imgUrl);
    // Send the file back to the client
    res.status(200).sendFile(filteredPath, (err) => {
      if (err) {
        res.status(500).send({
          message: 'error sending the file.',
          error: err.message,
        });
      }

      // Delete the file after sending
      deleteLocalFiles([filteredPath]);
    });
  } catch (error) {
    res.status(422).send({
      message: 'Unable to process image. Check the URL.',
      error: error.message,
    });
  }
};
