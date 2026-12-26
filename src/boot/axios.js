import { boot } from 'quasar/wrappers'
import axios from 'axios'
import { handleForbidden } from 'src/utils/apiErrors'

const api = axios.create({
    baseURL: process.env.API_URL,
    withCredentials: true
})

export default boot(({ app, router }) => {
    // 403 = authenticated but no permission (e.g. hitting a URL directly).
    // Keep the session, warn in yellow, and send the user back to home —
    // do NOT log them out.
    api.interceptors.response.use(
        response => response,
        error => {
            if (error.response && error.response.status === 403) {
                handleForbidden(error, router)
            }
            return Promise.reject(error)
        }
    )

    app.config.globalProperties.$axios = axios
    app.config.globalProperties.$api = api
})

export { api }
