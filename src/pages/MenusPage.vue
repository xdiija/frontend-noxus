<template>
    <div class="q-pa-md">
    <router-view />
    <ViewHeader
        :title="headerProps.title"
        :btnTo="headerProps.btnTo"
        :btnIcon="headerProps.btnIcon"
        :btnName="canCreate('menus') ? headerProps.btnName : ''"
    />
        <q-table :rows="rows" :columns="columns" row-key="name">
            <template v-slot:body-cell-actions="props">
                <q-td :props="props" class="q-gutter-sm">
                    <q-btn
                        v-if="canUpdate('menus')"
                        :icon="isActive(props.row.status) ? 'toggle_on' : 'toggle_off'"
                        :color="isActive(props.row.status) ? 'positive' : 'negative'"
                        dense size="sm"
                        @click="handleChangeStatus(props.row.id)">
                        <q-tooltip class="bg-accent">
                            {{ isActive(props.row.status) ? 'Inativar' : 'Ativar' }}
                        </q-tooltip>
                    </q-btn>
                    <q-btn
                        v-if="canUpdate('menus')"
                        icon="edit"
                        color="primary"
                        dense size="sm"
                        @click="handleEditMenu(props.row.id)"
                    >
                        <q-tooltip class="bg-accent">
                            Editar
                        </q-tooltip>
                    </q-btn>
                    <q-btn
                        v-if="canUpdate('menus')"
                        icon="delete"
                        color="primary"
                        dense size="sm"
                        @click="handleDestroy(props.row.id)"
                    >
                        <q-tooltip class="bg-accent">Excluir</q-tooltip>
                    </q-btn>
                </q-td>

            </template>
        </q-table>
    </div>
</template>

<script>
import { defineComponent, ref, onMounted } from 'vue'
import menusService from 'src/services/menusService'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import ViewHeader from 'components/ViewHeader.vue'
import notifications from '../utils/notifications'
import { isActive } from 'src/constants/statusOptions'
import { notifyApiError } from 'src/utils/apiErrors'
import usePermissions from 'src/composables/usePermissions'

const headerProps = {
    title: 'Menus',
    btnTo: 'menusForm',
    btnIcon: 'add',
    btnName: 'Adicionar'
}

export default defineComponent({
    name: 'MenusPage',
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
        const { list, changeStatus, destroy } = menusService()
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
                label: 'Rota',
                field: row => (row.route && row.route !== '') ? row.route : '-',
                name: 'route',
                sortable: true,
                align: 'left'
            },
            {
                label: 'Menu Pai',
                field: row => (row.parent && row.parent.name) ? row.parent.name : '-',
                name: 'parent',
                sortable: true,
                align: 'left'
            },
            {
                label: 'Exclusivo Noxus',
                field: row => row.exclusive_noxus ? 'Sim' : 'Não',
                name: 'parent',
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
            getMenus()
        })

        const getMenus = async () => {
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
                message: 'Deseja realmente alterar o status do menu?',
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
                    await getMenus()
                } catch (error) {
                    notifyApiError(error, 'Erro ao alterar o status do menu!')
                }
            })
        }

        const handleEditMenu = (id) => {
            router.push({ name: 'menusForm', params: { id } })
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
                    await getMenus()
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
            handleEditMenu,
            handleDestroy,
            canUpdate,
            canCreate
        }
    }
})
</script>
