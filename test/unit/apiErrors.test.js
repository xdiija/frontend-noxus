import { describe, it, expect, vi, beforeEach } from 'vitest'
import { notifyApiError, handleForbidden, loginErrorMessage } from 'src/utils/apiErrors'

const { notifyError } = vi.hoisted(() => ({ notifyError: vi.fn() }))
vi.mock('src/utils/notifications', () => ({
    default: () => ({ notifyError, notifySuccess: vi.fn() })
}))

const httpError = (status, data) => ({ response: { status, data } })
const shown = () => notifyError.mock.calls.map(([message]) => message)

describe('notifyApiError', () => {
    beforeEach(() => notifyError.mockClear())

    it('FERR-01 mostra cada mensagem de cada campo de errors, na ordem recebida', () => {
        notifyApiError(httpError(422, {
            message: 'Erro na validação dos dados.',
            errors: {
                name: ['O nome é obrigatório.', 'O nome deve ter no mínimo 2 caracteres.'],
                status: ['O status é inválido.']
            }
        }), 'padrão')

        expect(shown()).toEqual([
            'O nome é obrigatório.',
            'O nome deve ter no mínimo 2 caracteres.',
            'O status é inválido.'
        ])
    })

    it('FERR-02 mostra uma vez a message quando não há errors', () => {
        notifyApiError(httpError(422, {
            message: 'Não é possível inativar um perfil com usuários vinculados.'
        }), 'padrão')

        expect(shown()).toEqual(['Não é possível inativar um perfil com usuários vinculados.'])
    })

    it('FERR-03 mostra o aviso de conexão quando o erro não tem response', () => {
        notifyApiError({ code: 'ERR_NETWORK', message: 'Network Error' }, 'padrão')

        expect(shown()).toEqual(['Erro de conexão com o servidor. Tente novamente mais tarde.'])
    })

    it('FERR-04 não mostra nada no 403, que o interceptor já avisou', () => {
        notifyApiError(httpError(403, {
            message: 'Usuário sem permissão para acessar este recurso!'
        }), 'padrão')

        expect(shown()).toEqual([])
    })

    it('FERR-05 mostra o texto padrão da página quando não há message nem errors', () => {
        notifyApiError(httpError(500, {}), 'Erro ao alterar status!')
        notifyApiError(httpError(502, undefined), 'Erro ao alterar status!')

        expect(shown()).toEqual(['Erro ao alterar status!', 'Erro ao alterar status!'])
    })
})

describe('handleForbidden', () => {
    beforeEach(() => notifyError.mockClear())

    const routerAt = (name) => ({ currentRoute: { value: { name } }, push: vi.fn() })

    it('FERR-06 mostra a message do 403 e leva para a home', () => {
        const router = routerAt('users')

        handleForbidden(httpError(403, { message: 'Usuário sem permissão para acessar este recurso!' }), router)

        expect(shown()).toEqual(['Usuário sem permissão para acessar este recurso!'])
        expect(router.push).toHaveBeenCalledWith({ name: 'home' })
    })

    it('FERR-06 usa o texto padrão quando o 403 vem sem message e não navega se já está na home', () => {
        const router = routerAt('home')

        handleForbidden(httpError(403, {}), router)

        expect(shown()).toEqual(['Você não tem permissão para acessar este conteúdo.'])
        expect(router.push).not.toHaveBeenCalled()
    })
})

describe('loginErrorMessage', () => {
    it('FERR-07 avisa usuário inativo quando o 401 traz code inactive_user', () => {
        expect(loginErrorMessage(httpError(401, { message: 'Usuário inativo.', code: 'inactive_user' })))
            .toBe('Usuário inativo. Contate o administrador.')
    })

    it('FERR-07 avisa email ou senha incorretos nos outros 401', () => {
        expect(loginErrorMessage(httpError(401, { message: 'Email ou senha incorretos.' })))
            .toBe('Email ou senha incorretos.')
        expect(loginErrorMessage(httpError(401, {}))).toBe('Email ou senha incorretos.')
    })
})
