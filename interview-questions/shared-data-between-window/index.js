let loginWindow;

const openLogin = () => {
    const width = 600
    const height = 600

    const left = window.screenX + (window.outerWidth) / 2;
    const top = window.screenY + (window.outerHeight) / 2;

    // Define window features (disabling toolbars/menus makes it look like a modal popup)
    const features = `width=${width},height=${height},left=${left},top=${top},scrollbars=yes,resizable=yes`;

    // Open the popup
    // const popup = window.open(url, title, features);
    loginWindow = window.open("login.html", "_blank", features);
};

const sendMsgToLogin = () => {
    loginWindow.postMessage({ login: "Hello from Home" }, "*");
};

const sendMsgToHome = () => {
    window.opener.postMessage({ home: "Hello from Login" }, "*");
    setTimeout(() => {
        window.close();
    }, 2000);
};

window.addEventListener("message", (event) => {
    if (event.data?.home) {
        console.log(`Home page received a message ${event.data?.home}`);
    }

    if (event.data?.login) {
        console.log(`Login page received a message ${event.data?.login}`);
    }
});