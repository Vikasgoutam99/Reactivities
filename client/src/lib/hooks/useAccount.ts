import type { LoginSchema } from '../schemas/loginSchema'
import type { User } from '../types'
import agent from '../types/api/agent'
import { useNavigate } from 'react-router'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import type { RegisterSchema } from '../schemas/registerSchema'
export const useAccount = () => {

    const queryClient = useQueryClient()
    const navigate = useNavigate()
  
    const loginUser = useMutation({
        mutationFn: async (data: LoginSchema) => {
            await agent.post('/login?useCookies=true', data)
            
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['user']
            })
        }
    })

    const registerUser = useMutation({
        mutationFn: async (creds: RegisterSchema) => {
            await agent.post('/account/register', creds);
        },
        onSuccess: async () => {
            toast.success('Register successful - you can now login');
            navigate('/login');
        }
    })

    const {data: currentUser, isLoading: loadingUserInfo} = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const response = await agent.get<User>('/account/user-info')
            return response.data
        },
        enabled: !queryClient.getQueryData(['user'])
    })

    const logoutUser = useMutation({
        mutationFn: async () => {
            await agent.post('/account/logout')
        },
        onSuccess: async () => {
            queryClient.removeQueries({queryKey: ['user']}); 
            queryClient.removeQueries({queryKey: ['activities']}); 

            navigate('/')
        }
    })

    return {
        loginUser,
        currentUser,
        logoutUser,
        loadingUserInfo,
        registerUser
    }
}

