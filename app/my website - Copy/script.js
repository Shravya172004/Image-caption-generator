function generateCaption() {
    // Get the image input element and its file
    const imageInput = document.getElementById('imageInput');
    const captionOutput = document.getElementById('captionOutput');

    // Check if an image is selected
    if (imageInput.files && imageInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            // Simulate generating a caption for the uploaded image
            captionOutput.innerHTML = "Caption: A beautiful sunset over the mountains.";
        };
        reader.readAsDataURL(imageInput.files[0]); // Read the selected image
    } else {
        captionOutput.innerHTML = "Please select an image first.";
    }
}
