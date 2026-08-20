import styled from 'styled-components'

import Container from '@/shared/ui/Container'

import AutoPic from '@/assets/logo.png'
import Icon from '../shared/ui/Icon'

const Header = styled.header`
    display: flex;
    justify-content: space-evenly;

    align-items: center;
`

const Logo = styled.img`
    width: 60px;
    height: 60px;

    @media (max-width: 900px) {
        height: 48px;
        width: 48px;
    }
`

const NavigationBoard = styled.nav`
    display: flex;
    gap: 99px;

    @media (max-width: 960px) {
        gap: 33px;
    }
`
const navPageItems = ['О нас', 'Услуги', 'Как купить', 'Преимущества', 'Отзывы', '']

const NavigationPageItems = styled.ul`
    display: flex;
    gap: 40px;
    align-items: center;
    list-style-type: none;

    @media (max-width: 900px) {
        display: none;
    }
`

const NavigationContacts = styled.div`
    display: flex;
    column-gap: 28px;
`

const navContactItemsSocial = ['telegram', 'whatsapp', 'youtube']

const NavigationContactSocial = styled.ul`
    display: flex;
    gap: 20px;
    align-items: center;

    list-style-type: none;
`

const navContactItemsPhones = ['+7835267-52-52', '+7927997-12-42']
console.log(navContactItemsPhones[0].split('-').join(''))

const NavigationContactPhones = styled.address`
    display: flex;
    flex-direction: column;
    gap: 4px;
`

export default function HeaderAndBuyCar() {
    return (
        <Container $pt={28} $bgc={'#ffffff'}>
            <Header>
                <Logo src={AutoPic} />
                <NavigationBoard>
                    <NavigationPageItems>
                        {navPageItems.map((item, index) => (
                            <li>
                                <a key={index} href={`#${item}`}>
                                    {item}
                                </a>
                            </li>
                        ))}
                    </NavigationPageItems>
                    <NavigationContacts>
                        <NavigationContactSocial>
                            {navContactItemsSocial.map((item, index) => (
                                <li>
                                    <a key={index} href={`#${item}`}>
                                        <Icon name={item} height={30} width={30} />
                                    </a>
                                </li>
                            ))}
                        </NavigationContactSocial>

                        <NavigationContactPhones>
                            {navContactItemsPhones.map((item, index) => (
                                <a href={`tel:${item.split('-').join('')}`} key={index}>
                                    {item}
                                </a>
                            ))}
                        </NavigationContactPhones>
                    </NavigationContacts>
                </NavigationBoard>
            </Header>
        </Container>
    )
}
