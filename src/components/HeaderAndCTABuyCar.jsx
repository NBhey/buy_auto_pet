import styled, { keyframes } from 'styled-components'

import Container from '@/shared/ui/Container'

import AutoPic from '@/assets/logo.png'
import Icon from '../shared/ui/Icon'
import { useState } from 'react'

const Header = styled.header`
    display: flex;
    justify-content: space-between;

    column-gap: 22px;

    @media (max-width: 1220px) {
        padding: 0 10px;
    }
`

const Logo = styled.img`
    width: 60px;
    height: 60px;

    @media (max-width: 960px) {
        height: 48px;
        width: 48px;
    }
`

const NavigationBoard = styled.nav`
    display: flex;
    gap: 48px;

    @media (max-width: 960px) {
        gap: 33px;
    }

    @media (max-width: 960px) {
        gap: 33px;
    }
`
const navPageItems = ['О нас', 'Услуги', 'Как купить', 'Преимущества', 'Отзывы', '']

const NavigationPageItems = styled.ul`
    display: flex;
    flex-direction: ${props => (props.$flexDirection ? props.$flexDirection : 'row')};
    gap: ${props => (props.$gap ? props.$gap : '40px')};
    align-items: center;

    list-style-type: none;

    @media (max-width: 960px) {
        padding-top: 32px;

        display: ${props => (props.$isShow ? 'flex' : 'none')};
        flex-direction: column;
        row-gap: 40px;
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

const ContactSocialIcon = styled(Icon)`
    &:hover {
        color: #f50e30;
    }
`

const navContactItemsPhones = ['+7835267-52-52', '+7927997-12-42']

const NavigationContactPhones = styled.address`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;

    @media (max-width: 960px) {
        display: none;
    }
`

const BurgerBtn = styled.button`
    all: unset;
    display: none;

    @media (max-width: 960px) {
        display: block;
    }
`

const CrossBtn = styled.button`
    all: unset;
    display: none;

    @media (max-width: 960px) {
        display: block;
        position: absolute;
        right: 20px;
        top: 20px;
    }
`

const Menu = styled.div`
    padding-top: 8px;

    display: flex;
    flex-direction: column;
    align-items: center;

    position: fixed;
    z-index: 1;
    background-color: #f4f6f8;
    height: 100vh;

    width: 100%;
    overflow: hidden;

    top: 0;
    left: 0;
    transform: translateX(${props => (props.$isOpen ? '0' : '-100%')});
    transition: transform 0.5s ease-out;
`

const MobileMenu = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <BurgerBtn
                onClick={() => {
                    setIsOpen(!isOpen)
                }}
            >
                <Icon width={24} height={24} name={'burgerMenu'} />
            </BurgerBtn>
            <Menu $isOpen={isOpen}>
                <Logo src={AutoPic} />

                <CrossBtn
                    onClick={() => {
                        setIsOpen(!isOpen)
                    }}
                >
                    <Icon width={24} height={24} name={'crossMenu'} />
                </CrossBtn>

                <NavigationPageItems $isShow={true}>
                    {navPageItems.map((item, index) => (
                        <li>
                            <a key={index} href={`#${item}`}>
                                {item}
                            </a>
                        </li>
                    ))}
                </NavigationPageItems>
                <div style={{ display: 'flex' }}>
                    <Icon width={24} height={24} name="phone" color="#F50E30" />
                    <a href="tel:+79279971242">7927997-12-42</a>
                </div>
            </Menu>
        </>
    )
}

export default function HeaderAndCTABuyCar() {
    return (
        <Container $pt={28}>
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
                                        <ContactSocialIcon name={item} height={30} width={30} />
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

                    <MobileMenu />
                </NavigationBoard>
            </Header>

            <section style={{ display: 'flex', flexDirection: 'column' }}>
                <div>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Rerum dolorem
                    deserunt, doloribus expedita tempore nobis nesciunt, esse labore laboriosam
                    quisquam error ullam? Omnis perspiciatis tempora illum, voluptates dicta
                    inventore ipsum. Sint nisi, ea aliquam cupiditate blanditiis nam harum earum!
                    Impedit aspernatur mollitia quasi repellendus tempora distinctio quidem. Quod
                    ratione expedita aut aspernatur quia excepturi placeat, sint qui vero,
                    voluptates ut! Cupiditate neque deserunt voluptatum veniam temporibus quos aut
                    aliquam esse architecto molestias! Animi dignissimos aliquid totam maxime sint
                    voluptatibus nostrum aut, eum cupiditate saepe deleniti consectetur excepturi
                    maiores laudantium tempore! Velit quaerat ullam itaque voluptatum rerum
                    asperiores libero, nesciunt eos inventore quisquam nam architecto iure
                    repellendus ipsa eligendi fugit error explicabo hic sequi laborum voluptatem
                    dolores quam. Perspiciatis, reiciendis harum. Rem quisquam hic quaerat incidunt
                    dolorum ducimus commodi doloremque non, eum maxime asperiores nobis obcaecati
                    natus, atque placeat. Aliquam non repellat totam, facere sunt architecto vel.
                    Quas consequatur sint maxime! Consectetur accusantium temporibus atque
                    cupiditate reprehenderit fugiat, libero soluta numquam ullam sapiente vero
                    laudantium repellat rem ipsum, officiis accusamus cum est corporis! Cumque
                    ratione nobis vel repudiandae vitae optio impedit! In vel nulla iusto et, quidem
                    suscipit. Incidunt eius blanditiis impedit voluptate ut inventore ullam. Hic
                    nemo laudantium possimus aspernatur provident aliquid molestias nostrum placeat
                    voluptatibus? Saepe sunt delectus pariatur! Doloribus cupiditate aspernatur
                    sequi amet commodi labore a officiis dolores praesentium, tempore alias
                    obcaecati deserunt rerum laborum veniam, eum similique. Quod, nihil! Ex quae id
                    asperiores fugiat repudiandae vitae porro. Praesentium sint nisi sunt, animi
                    repellat iste, a ullam, nesciunt asperiores totam quas rerum impedit iure veniam
                    harum. Earum in eaque ullam nemo deserunt consequuntur suscipit! Ad amet iure
                    corrupti? Corporis animi aliquam blanditiis repellat corrupti accusamus dolor
                    quaerat sequi eum perferendis. Adipisci dignissimos placeat perspiciatis
                    praesentium atque nulla optio. Officiis delectus quo ex et laborum illo
                    excepturi voluptatem corporis. Adipisci recusandae, corporis modi officia
                    aliquid ab, omnis dolorem saepe at natus, doloremque quas. Ut dicta nam minima
                    commodi, dignissimos, vitae expedita suscipit ducimus maiores tempore dolore?
                    Placeat, ad corrupti. Doloremque, fugiat facere, suscipit impedit recusandae
                    vero numquam perferendis reiciendis expedita cum rerum doloribus sapiente labore
                    iusto fuga corrupti eos minima omnis fugit molestiae natus aut dolorem delectus!
                    Doloribus, placeat? Expedita quas necessitatibus sapiente itaque, maiores ipsum?
                    Esse assumenda vero, fugiat aliquam debitis in, natus saepe nobis, provident
                    iure mollitia nihil quisquam non. Rem, doloremque similique distinctio libero
                    quis amet! Fuga dolor aspernatur quae id velit necessitatibus saepe et aperiam
                    nihil laborum. Minima quaerat reprehenderit exercitationem obcaecati, laborum
                    modi ratione! Vitae aspernatur ullam obcaecati nisi tempore rerum, nostrum vel
                    veritatis. Assumenda est cum aliquam, commodi veritatis consequuntur illum,
                    labore quidem in ab nisi esse quae ut rem, tempore porro! Officia alias, aliquam
                    esse dolorum provident numquam fugit accusantium iusto veritatis. Quos, iure
                    quis minus esse, quibusdam suscipit repellat nihil asperiores perspiciatis
                    veniam omnis doloribus! Natus, beatae? Ex, corporis saepe ut quia eos quibusdam
                    rerum expedita blanditiis? Ipsa molestiae dicta distinctio? In nisi eius nulla
                    alias iusto praesentium non, dicta suscipit, voluptas optio autem labore sint,
                    perspiciatis blanditiis perferendis doloribus commodi amet excepturi odio
                    laboriosam fuga saepe dolorum earum consectetur? Beatae! Iste sed nostrum
                    doloremque nobis, explicabo ex soluta eos, quas rem ad dolore eius autem et
                    provident magnam maxime itaque praesentium? Consequatur ipsa quidem molestias
                    tempore vero, possimus accusamus corrupti. Praesentium, ad tempora nobis, ea
                    iure unde ipsam nam obcaecati sunt magni est esse quibusdam voluptates error
                    molestiae dolorem quasi illo, animi at assumenda dolores itaque sint? Animi,
                    ipsam error! Pariatur repellat possimus officiis provident et tempora incidunt
                    earum assumenda. Consequuntur ad odio consectetur ipsum voluptas architecto
                    dignissimos nam perferendis, quidem voluptates hic ex possimus. Sapiente cumque
                    officia id aliquid. Dicta inventore porro, ratione corporis libero cum
                    consequatur nesciunt repudiandae delectus fugit praesentium obcaecati quia error
                    facere doloremque illum magni, veritatis enim deleniti laboriosam et! Doloribus
                    ipsam minima quisquam exercitationem? Quae repudiandae corporis culpa voluptas
                    et, iure quibusdam recusandae. Officia voluptatem deserunt earum hic perferendis
                    commodi nulla assumenda rerum, voluptatum minima quasi veritatis, quisquam, ipsa
                    recusandae ex non. Laudantium, vitae? Laborum et voluptate rem facilis natus
                    repellat saepe. Vel dolorem incidunt veniam repudiandae nisi sapiente maiores
                    architecto vitae, ad nam reprehenderit, asperiores qui esse corporis facilis ut
                    nesciunt repellendus? Perspiciatis? Qui minus, nobis quis tempora sequi deleniti
                    illum laboriosam nostrum quam sint eos, voluptatum, animi dicta ut temporibus
                    vitae quaerat quo. Quo, fugiat recusandae nisi cupiditate ab adipisci.
                    Excepturi, quaerat. Cumque, officiis harum consequuntur quae praesentium, natus
                    adipisci necessitatibus veritatis similique magnam quasi error, unde autem sequi
                    repellat explicabo ullam a eligendi quia! Accusamus animi ab ad minima,
                    perferendis dolores! Unde ex eos, in officiis recusandae corrupti dolorum sunt,
                    accusantium, blanditiis inventore eligendi ipsa. Blanditiis odit minus sed
                    maiores omnis hic ab aliquid quas dicta, fugit error autem modi voluptatem?
                    Beatae reprehenderit aspernatur obcaecati iusto nesciunt architecto fugit
                    placeat, alias repudiandae quidem iure at laudantium impedit, natus nihil
                    accusamus! Iure consequuntur libero at velit aperiam assumenda expedita dolores
                    inventore. Officia. Quo ea nihil laboriosam, veniam officia doloribus! Impedit
                    veritatis fugiat nesciunt accusamus sunt accusantium, dolorem, magni, amet dolor
                    repellendus aperiam sapiente molestiae corporis! Ipsa velit pariatur aliquid
                    consectetur. Doloribus, aspernatur. Veritatis dolorem blanditiis sunt magnam
                    laborum incidunt ipsam magni possimus, aspernatur officiis velit doloribus est
                    repudiandae perferendis consequuntur pariatur nihil illo vel perspiciatis
                    aperiam optio cum modi fugit natus! Recusandae. Labore voluptates qui
                    perspiciatis distinctio placeat explicabo eveniet similique voluptatibus
                    aliquid. Ab nam, ipsam provident unde ea maiores temporibus ut, non nesciunt in
                    eius hic quaerat facilis optio necessitatibus nisi. Fuga sit dolore aut
                    cupiditate blanditiis unde, tempore dicta! Nobis ducimus, voluptatibus, quisquam
                    voluptates dolorum ipsa voluptatum quaerat eaque, quod doloremque dignissimos
                    recusandae nemo quo quidem minus sapiente pariatur dolor? Quaerat accusantium
                    sequi porro quos fugit eligendi repellat temporibus doloremque aspernatur quas
                    quibusdam a praesentium, dicta dignissimos numquam non ratione cum hic nobis
                    perspiciatis ducimus consequatur. Hic aperiam sequi aspernatur! Suscipit dolore
                    officiis, adipisci ex recusandae id similique dolores necessitatibus quasi rerum
                    magni vitae eum sint consequuntur inventore ipsa minima consectetur facere
                    voluptas nam nobis culpa debitis itaque! Aspernatur, consequatur?
                </div>
            </section>
        </Container>
    )
}
