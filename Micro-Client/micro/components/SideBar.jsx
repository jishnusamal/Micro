import React from 'react'
import {
    IconButton,
    Avatar,
    Box,
    CloseButton,
    Flex,
    HStack,
    VStack,
    Icon,
    useColorModeValue,
    Link,
    Drawer,
    DrawerContent,
    Text,
    useDisclosure,
    BoxProps,
    FlexProps,
    Menu,
    MenuButton,
    MenuDivider,
    MenuItem,
    MenuList,
    Button,
} from '@chakra-ui/react';
import {
    FiHome,
    FiTrendingUp,
    FiCompass,
    FiStar,
    FiSettings,
    FiMenu,
    FiChevronDown,
} from 'react-icons/fi'
import { NextLink } from 'next/link'
import Image from 'next/image'
import axios from 'axios'
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { RESET } from 'jotai/utils'
import MD5 from 'crypto-js/md5'
import { JWT_access, JWT_refresh, UserData, LoggedIn } from '@/store';
import MicroBanner from '@/public/micro-banner.png'


const LinkItems = [
    { name: 'Dashboard', icon: FiHome, link: '/dashboard' },
    { name: 'Trending', icon: FiTrendingUp, link: '#' },
    { name: 'Explore', icon: FiCompass, link: '#' },
    { name: 'Favourites', icon: FiStar, link: '#' },
    { name: 'Settings', icon: FiSettings, link: '/settings' },
];

const ProfileLinkItems = [
    { name: 'Profile', link: '/settings/profile' },
    { name: 'Settings', link: '/settings' },
    { name: 'Billing', link: '/settings/billing' }
]

const SideBar = ({ children }) => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const User = useAtomValue(UserData)
    const [access, setAccess] = useAtom(JWT_access)
    const [refresh, setRefresh] = useAtom(JWT_refresh)
    const isLoggedIn = useSetAtom(LoggedIn)


    const logout = () => {
        axios.post(`${process.env.NEXT_PUBLIC_API_PORT}auth/logout/`, {
            "refresh": refresh,
        }, {
            headers: {
                Authorization: `JWT ${access}`
            }
        })
        .then(res => {
            // console.log(res.data)
            isLoggedIn(false)
            setAccess(RESET)
            setRefresh(RESET)
        })
        .catch(e => {
            console.log(e)
            if (err.response.status == 401) {
                // setTokenValid(false)
                axios.post(`${process.env.NEXT_PUBLIC_API_PORT}auth/token/refresh/`, {
                    'refresh': refresh,
                })
                .then(res => {
                    setAccess(res.data.access)
                }).catch(err => {
                    console.log(err)
                    
                });
            }
        })
    }
    return (
        <Box minH="100vh" bg={useColorModeValue('gray.100', 'gray.900')}>
            <SidebarContent
                onClose={() => onClose}
                display={{ base: 'none', md: 'block' }}
            />
            {/* {console.log(MD5(User.email).toString())} */}
            <Drawer
                autoFocus={false}
                isOpen={isOpen}
                placement="left"
                onClose={onClose}
                returnFocusOnClose={false}
                onOverlayClick={onClose}
                size="full">
                <DrawerContent>
                    <SidebarContent onClose={onClose} />
                </DrawerContent>
            </Drawer>
            {/* mobilenav */}
            <MobileNav onOpen={onOpen} logout={logout} User={User} key='mobile' />
            <Box ml={{ base: 0, md: 60 }} p="4">
                {children}
            </Box>
        </Box>
    );
}

const SidebarContent = ({ onClose, ...rest }) => {
    return (
        <Box
            transition="3s ease"
            bg={useColorModeValue('white', 'gray.900')}
            borderRight="1px"
            borderRightColor={useColorModeValue('gray.200', 'gray.700')}
            w={{ base: 'full', md: 60 }}
            pos="fixed"
            h="full"
            {...rest}>
            <Flex h="20" alignItems="center" mx="8" justifyContent="space-between">
                {/* <Text fontSize="2xl" fontFamily="monospace" fontWeight="bold">
                    Logo
                </Text> */}
                <Image src={MicroBanner} alt="Micro Logo" priority placeholder='blur' />
                <CloseButton display={{ base: 'flex', md: 'none' }} onClick={onClose} />
            </Flex>
            {LinkItems.map((link) => (
                <NavItem key={link.name} link={link.link} icon={link.icon}>
                    {link.name}
                </NavItem>
            ))}
        </Box>
    );
};

const NavItem = ({ icon, children, link, ...rest }) => {
    return (
        <Link href={link && link} as={NextLink} style={{ textDecoration: 'none' }} _focus={{ boxShadow: 'none' }}>
            <Flex
                align="center"
                p="4"
                mx="4"
                borderRadius="lg"
                role="group"
                cursor="pointer"
                _hover={{
                    bg: 'brand.accent',
                    color: 'white',
                }}
                {...rest}>
                {icon && (
                    <Icon
                        mr="4"
                        fontSize="16"
                        _groupHover={{
                            color: 'white',
                        }}
                        as={icon}
                    />
                )}
                {children}
            </Flex>
        </Link>
    );
};

const MobileNav = ({ onOpen, logout, User, ...rest }) => {
    return (
        <Flex
            ml={{ base: 0, md: 60 }}
            px={{ base: 4, md: 4 }}
            height="20"
            alignItems="center"
            bg={useColorModeValue('white', 'gray.900')}
            borderBottomWidth="1px"
            borderBottomColor={useColorModeValue('gray.200', 'gray.700')}
            justifyContent={{ base: 'space-between', md: 'flex-end' }}
            {...rest}>
            <IconButton
                display={{ base: 'flex', md: 'none' }}
                onClick={onOpen}
                variant="outline"
                aria-label="open menu"
                icon={<FiMenu />}
            />

            <Text
                display={{ base: 'flex', md: 'none' }}
                fontSize="2xl"
                fontFamily="monospace"
                fontWeight="bold">
                <Image src={MicroBanner} alt="Micro Logo" priority placeholder='blur' />
            </Text>

            <HStack spacing={{ base: '0', md: '6' }}>
                {/* <IconButton
                    size="lg"
                    variant="ghost"
                    aria-label="open menu"
                    icon={<FiBell />}
                /> */}
                <Flex alignItems={'center'}>
                    <Menu>
                        <MenuButton
                            py={2}
                            transition="all 0.3s"
                            _focus={{ boxShadow: 'none' }}>
                            <HStack>
                                <Avatar
                                    size='sm'
                                    name={`${User.first_name} ${User.last_name}`}
                                    src={`https://gravatar.com/avatar/${MD5(User.email).toString()}`}
                                />
                                <VStack
                                    display={{ base: 'none', md: 'flex' }}
                                    alignItems="flex-start"
                                    spacing="1px"
                                    ml="2"
                                >
                                    <Text fontSize="sm">{`${User.first_name} ${User.last_name}`}</Text>
                                    <Text fontSize="xs" color="gray.600">
                                        { User.is_superuser && 'Admin' }
                                    </Text>
                                </VStack>
                                <Box display={{ base: 'none', md: 'flex' }}>
                                    <FiChevronDown />
                                </Box>
                            </HStack>
                        </MenuButton>
                        <MenuList
                            bg={useColorModeValue('white', 'gray.900')}
                            borderColor={useColorModeValue('gray.200', 'gray.700')}>
                            { ProfileLinkItems.map((item) => (
                                <MenuItem as='a' href={item.link} >
                                {/* <Link as='a' href={item.link} sx={{ textDecoration: 'none' }}> */}
                                    {item.name}
                                {/* </Link> */}
                                </MenuItem>
                            ))}
                            <MenuDivider />
                            <MenuItem as='button' onClick={logout}>
                                Sign Out
                            </MenuItem>
                        </MenuList>
                    </Menu>
                </Flex>
            </HStack>
        </Flex>
    );
}

export default SideBar