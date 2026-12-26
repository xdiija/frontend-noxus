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
