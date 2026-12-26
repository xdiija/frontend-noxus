import { describe, it, expect, vi, beforeEach } from 'vitest'
import { notifyApiError } from 'src/utils/apiErrors'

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
