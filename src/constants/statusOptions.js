export const STATUS = {
    ACTIVE: 1,
    INACTIVE: 2
}

export const STATUS_LABELS = {
    [STATUS.ACTIVE]: 'Ativo',
    [STATUS.INACTIVE]: 'Inativo'
}

export const activeInactive = Object.entries(STATUS_LABELS).map(
    ([value, label]) => ({ value: Number(value), label })
)

// Ativo/inativo sempre pelo id (enum Status do backend), nunca pelo texto.
export const isActive = (status) => status?.id === STATUS.ACTIVE

// Toggle "Ativo" (true/false) → status do backend (1/2).
export const toStatusId = (active) => active ? STATUS.ACTIVE : STATUS.INACTIVE
