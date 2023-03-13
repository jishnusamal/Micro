import React from 'react'
import { JWT_access, JWT_refresh } from '@/store';
import { useAtomValue, useSetAtom } from 'jotai';
import axios from 'axios';
import { useRouter } from 'next/router';

const RefreshToken = () => {
    const router = useRouter()
    const refresh = useAtomValue(JWT_refresh)
    const setAccess = useSetAtom(JWT_access)
    const apiPort = process.env.NEXT_PUBLIC_API_PORT

    setInterval(() => {
        axios.post(`${apiPort}auth/token/refresh/`, {
            'refresh': refresh,
        }).then(res => {
            setAccess(res.data.access)
            if (res.status == 401) {
                router.push('/auth/signin')
            }
        }).catch(err => {
            console.error(err.data)
        });
    }, 9*60*1000);
}

export default RefreshToken