import { describe, it, expect } from 'vitest'
import { isActive, toStatusId, STATUS } from 'src/constants/statusOptions'

describe('isActive', () => {
    it('FSTS-01 é verdadeiro só quando status.id é STATUS.ACTIVE', () => {
        expect(isActive({ id: STATUS.ACTIVE, name: 'Ativo' })).toBe(true)
        expect(isActive({ id: STATUS.INACTIVE, name: 'Inativo' })).toBe(false)
        expect(isActive({ id: 0, name: null })).toBe(false)
        expect(isActive(null)).toBe(false)
        expect(isActive(undefined)).toBe(false)
    })

    it('FSTS-01 decide pelo id e ignora o texto do status', () => {
        expect(isActive({ id: STATUS.ACTIVE, name: 'Habilitado' })).toBe(true)
        expect(isActive({ id: STATUS.INACTIVE, name: 'Ativo' })).toBe(false)
        expect(isActive({ id: '1', name: 'Ativo' })).toBe(false)
    })
})

describe('formulário de voluntário', () => {
    it('FSTS-03 envia status 1 com o toggle Ativo ligado e 2 com ele desligado', () => {
        expect(toStatusId(true)).toBe(1)
        expect(toStatusId(false)).toBe(2)
    })

    it('FSTS-04 liga o toggle Ativo só quando status.id é STATUS.ACTIVE', () => {
        expect(isActive({ id: 1, name: 'Ativo' })).toBe(true)
        expect(isActive({ id: 2, name: 'Inativo' })).toBe(false)
    })
})
