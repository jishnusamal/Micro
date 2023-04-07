import React, { useEffect } from 'react'
import { AccessTokenValid, JWT_access, JWT_refresh } from '@/store';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import axios from 'axios';

const RefreshToken = () => {
    const refresh = useAtomValue(JWT_refresh)
    const setAccess = useSetAtom(JWT_access)
    const [isTokenValid, setTokenValid] = useAtom(AccessTokenValid)
    const apiPort = process.env.NEXT_PUBLIC_API_PORT
    const FetchRefreshToken = () => {
        axios.post(`${apiPort}auth/token/refresh/`, {
            'refresh': refresh,
        })
        .then(res => {
            setAccess(res.data.access)
            // setTokenValid(true)
        }).catch(err => {
            console.log(err)
            
        });
    }

    // useEffect(() => console.log('First Render', []))

    useEffect(() => {
        setInterval(() => {
            FetchRefreshToken()
        }, 8*60*1000);
    }, [refresh, isTokenValid])
}

export default RefreshToken