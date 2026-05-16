import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

let setLoadingGlobal = null;
let activeRequests = 0; // Bach n-7llo l-bug dial concurrent requests

export const attachLoadingHandler = (fn) => {
    setLoadingGlobal = fn;
};

// Fonction sghira t-gérer l-loading automatic
const updateLoading = (increment) => {
    if (!setLoadingGlobal) return;
    activeRequests += increment;
    
    if (activeRequests > 0) {
        setLoadingGlobal(true);
    } else {
        activeRequests = 0; // Pour la sécurité
        setLoadingGlobal(false);
    }
};

/*
|--------------------------------------------------------------------------
| REQUEST INTERCEPTOR
|--------------------------------------------------------------------------
*/
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        updateLoading(1); // Request bdat (+1)
        return config;
    },
    (error) => {
        updateLoading(-1); // Request fchat (-1)
        return Promise.reject(error);
    }
);

/*
|--------------------------------------------------------------------------
| RESPONSE INTERCEPTOR (Jme3nahom hna)
|--------------------------------------------------------------------------
*/
api.interceptors.response.use(
    (response) => {
        updateLoading(-1); // Request salat b nja7 (-1)

        // Sync theme when getting user profile
        if (response.config.url === '/api/Settings/profile' && response.data) {
            const userTheme = response.data.theme;
            if (userTheme) {
                localStorage.setItem('theme', userTheme);
                if (userTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                } else {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                }
            }
        }
        
        return response;
    },
    (error) => {
        updateLoading(-1); // Request salat b error (-1)

        const { status } = error.response || {};
        const currentPath = window.location.pathname;

        if (status === 401) {
            if (
                currentPath.includes("login") ||
                currentPath.includes("verify-notice") ||
                currentPath.includes("verify-email")
            ) {
                return Promise.reject(error);
            }

            localStorage.clear();
            window.location.href = "/auth/login";
        }

        if (status === 403) {
            if (currentPath.includes("verify-notice")) {
                return new Promise(() => {}); // Hna kat-blocqui l-error chaine mzyan b7al li derti
            }
            window.location.href = "/auth/verify-notice";
        }

        if (status === 500) {
            console.error("Server Error (Laravel logs)");
        }

        return Promise.reject(error);
    }
);

export default api;