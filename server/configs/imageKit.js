// imageKit.js
import ImageKit from "imagekit";
import { config } from 'dotenv';

config(); // Load environment variables from .env file

console.log("Initializing ImageKit with the following configuration:");
console.log("Public Key:", process.env.IMAGEKIT_PUBLIC_KEY ? "Loaded" : "Not Loaded");
console.log("Private Key:", process.env.IMAGEKIT_PRIVATE_KEY ? "Loaded" : "Not Loaded");
console.log("URL Endpoint:", process.env.IMAGEKIT_URL_ENDPOINT ? "Loaded" : "Not Loaded");


if(!process.env.IMAGEKIT_PUBLIC_KEY || !process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
  console.error("Error: Missing ImageKit configuration in environment variables.");
  process.exit(1); // Exit the application if configuration is missing
}

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

export default imagekit;