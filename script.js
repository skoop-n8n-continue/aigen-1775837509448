async function loadAppData() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to load app data:', error);
        return null;
    }
}

async function init() {
    const data = await loadAppData();
    if (!data) return;

    // Apply data-driven styles
    const appSettings = data.sections.app_settings;
    if (appSettings) {
        if (appSettings.primary_color) {
            document.documentElement.style.setProperty('--primary-color', appSettings.primary_color.value);
        }
        if (appSettings.background_color) {
            document.documentElement.style.setProperty('--background-color', appSettings.background_color.value);
        }
        if (appSettings.text_color) {
            document.documentElement.style.setProperty('--text_color', appSettings.text_color.value);
        }
    }

    // Populate content
    const content = data.sections.content;
    if (content) {
        if (content.headline) {
            document.getElementById('headline').textContent = content.headline.value;
        }
        if (content.dog_image) {
            const img = document.getElementById('dog-image');
            img.src = content.dog_image.value;

            // Optional: Wait for image to load before revealing
            await new Promise((resolve) => {
                if (img.complete) {
                    resolve();
                } else {
                    img.onload = resolve;
                    img.onerror = resolve; // Continue even if image fails
                }
            });
        }
    }

    // Reveal the app
    document.getElementById('app-container').classList.add('loaded');
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
