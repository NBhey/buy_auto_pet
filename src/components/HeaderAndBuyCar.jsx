import styled from 'styled-components'

import Container from '@/shared/ui/Container'

import AutoPic from '@/assets/logo.png'

const Header = styled.header`
    display: flex;
    justify-content: space-evenly;
`

const Logo = styled.img`
    width: 60px;
    height: 60px;

    @media (max-width: 900px) {
        height: 48px;
        width: 48px;
    }
`
const navItems = ['О нас', 'Услуги', 'Как купить', 'Преимущества', 'Отзывы', '']

const NavigationMenu = styled.nav`
    display: flex;
    gap: 40px;
`

const NavigationItemsMenu = styled.nav`
    display: flex;
    gap: 40px;
`

export default function HeaderAndBuyCar() {
    return (
        <Container>
            <Header>
                <Logo src={AutoPic} />
                <NavigationItemsMenu>
                    {navItems.map((item, index) => (
                        <a key={index} href={`#${item}`}>
                            {item}
                        </a>
                    ))}
                </NavigationItemsMenu>
            </Header>
        </Container>
    )
}
