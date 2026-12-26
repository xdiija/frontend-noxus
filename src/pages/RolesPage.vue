<template>
    <div class="q-pa-md">
    <router-view />
    <ViewHeader
        :title="headerProps.title"
        :btnTo="headerProps.btnTo"
        :btnIcon="headerProps.btnIcon"
        :btnName="canCreate('roles') ? headerProps.btnName : ''"
    />
        <q-table :rows="rows" :columns="columns" row-key="name">
            <template v-slot:body-cell-actions="props">
                <q-td :props="props" class="q-gutter-sm">
                    <q-btn
                        v-if="canUpdate('roles')"
                        :icon="isActive(props.row.status) ? 'toggle_on' : 'toggle_off'"
                        :color="isActive(props.row.status) ? 'positive' : 'negative'"
                        dense size="sm"
                        @click="handleChangeStatus(props.row.id)">
                        <q-tooltip class="bg-accent">
                            {{ isActive(props.row.status) ? 'Inativar' : 'Ativar' }}
                        </q-tooltip>
                    </q-btn>
                    <q-btn
                        v-if="canUpdate('roles')"
                        icon="edit"
                        color="primary"
                        dense size="sm"
                        @click="handleEditRoles(props.row.id)"
                    >
                        <q-tooltip class="bg-primary">
                            Editar
                        </q-tooltip>
                    </q-btn>
                    <q-btn
                        v-if="canUpdate('roles')"
                        icon="delete"
                        color="primary"
                        dense size="sm"
                        @click="handleDestroy(props.row.id)"
                    >
                        <q-tooltip class="bg-primary">Excluir</q-tooltip>
                    </q-btn>
                </q-td>

            </template>
        </q-table>
    </div>
</template>

<script>
import { defineComponent, ref, onMounted } from 'vue'
import rolesService from 'src/services/rolesService'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import ViewHeader from 'components/ViewHeader.vue'
import notifications from '../utils/notifications'
import { isActive } from 'src/constants/statusOptions'
import { notifyApiError } from 'src/utils/apiErrors'
import usePermissions from 'src/composables/usePermissions'

const headerProps = {
    title: 'Perfis',
    btnTo: 'rolesForm',
    btnIcon: 'add',
    btnName: 'Adicionar'
}

export default defineComponent({
    name: 'RolesPage',
    components: { ViewHeader },
    props: {
        user: {
            type: Object,
            required: true
        }
    },
    setup () {
        const $q = useQuasar()
        const { notifySuccess } = notifications()
        const router = useRouter()
        const rows = ref([])
        const { list, changeStatus, destroy } = rolesService()
        const { canUpdate, canCreate } = usePermissions()
        const columns = [
            {
                label: 'ID',
                field: 'id',
                name: 'id',
                sortable: true,
                align: 'left'
            },
            {
                label: 'Nome',
                field: 'name',
                name: 'name',
                sortable: true,
                align: 'left'
            },
            {
                label: 'Status',
                field: row => row.status.name,
                name: 'email',
                sortable: true,
                align: 'left'
            },
            {
                label: 'Ações',
                field: 'actions',
                name: 'actions',
                align: 'right'
            }
        ]

        onMounted(() => {
            getRoles()
        })

        const getRoles = async () => {
            try {
                const { data } = await list()
                rows.value = data.data
            } catch (error) {
                console.log(error)
            }
        }

        const handleChangeStatus = async (id) => {

            $q.dialog({
                title: 'Confirmação',
                message: 'Deseja realmente alterar o status do perfil?',
                cancel: {
                    label: 'Cancelar',
                    color: 'primary',
                    outline: true
                },
                ok: {
                    label: 'Confirmar',
                    color: 'primary'
                },
                persistent: true
            }).onOk(async () => {
                try {
                    await changeStatus(id)
                    notifySuccess('Status alterado com sucesso!')
                    await getRoles()
                } catch (error) {
                    notifyApiError(error, 'Erro ao alterar o status do perfil!')
                }
            })
        }

        const handleEditRoles = (id) => {
            router.push({ name: 'rolesForm', params: { id } })
        }

        const handleDestroy = async (id) => {
            try {
                $q.dialog({
                    title: 'Confirmação',
                    message: 'Deseja realmente excluir o registro?',
                    cancel: {
                        label: 'Cancelar',
                        color: 'primary',
                        outline: true
                    },
                    ok: {
                        label: 'Confirmar',
                        color: 'primary'
                    },
                    persistent: true
                }).onOk(async () => {
                    await destroy(id)
                    $q.notify({
                        message: `Registro ${id} removido!`,
                        icon: 'check',
                        color: 'positive'
                    })
                    await getRoles()
                })
            } catch (error) {
                $q.notify({
                    message: 'Erro ao excluir registro!',
                    icon: 'times',
                    color: 'negative'
                })
            }
        }

        return {
            isActive,
            headerProps,
            rows,
            columns,
            handleChangeStatus,
            handleEditRoles,
            handleDestroy,
            canUpdate,
            canCreate
        }
    }
})
</script>
