import notifications from 'src/utils/notifications'

// Lê o formato único de erro da API (backend nxb-92): todo erro tem
// `message`, e o 422 tem também `errors` ({ campo: [mensagens] }).

export const NETWORK_ERROR_MESSAGE = 'Erro de conexão com o servidor. Tente novamente mais tarde.'

/**
 * As mensagens a mostrar para um erro do axios, na ordem em que chegaram.
 * O 403 devolve nenhuma: o interceptor do axios já avisou.
 */
export const apiErrorMessages = (error, fallback) => {
    const response = error?.response

    if (!response) return [NETWORK_ERROR_MESSAGE]
    if (response.status === 403) return []

    const { errors, message } = response.data ?? {}

    if (errors && typeof errors === 'object') {
        return Object.values(errors).flatMap(messages => [].concat(messages))
    }

    return [message || fallback]
}

/** Mostra cada mensagem do erro com notifyError. */
export const notifyApiError = (error, fallback) => {
    const { notifyError } = notifications()
    apiErrorMessages(error, fallback).forEach(message => notifyError(message))
}

export const FORBIDDEN_FALLBACK = 'Você não tem permissão para acessar este conteúdo.'

/**
 * 403 = autenticado, mas sem permissão (ex.: URL digitada direto). Avisa com
 * a mensagem do backend e volta para a home, sem deslogar.
 */
export const handleForbidden = (error, router) => {
    const { notifyError } = notifications()
    notifyError(error.response?.data?.message || FORBIDDEN_FALLBACK)

    if (router.currentRoute.value.name !== 'home') {
        router.push({ name: 'home' })
    }
}

/** A mensagem a mostrar quando o login falha. */
export const loginErrorMessage = (error) => {
    if (!error?.response) return NETWORK_ERROR_MESSAGE

    if (error.response.status === 401) {
        return error.response.data?.code === 'inactive_user'
            ? 'Usuário inativo. Contate o administrador.'
            : 'Email ou senha incorretos.'
    }

    return 'Erro ao efetuar login. Tente novamente.'
}
