import styled from 'styled-components'

const Container = styled.div`
    max-width: ${props => (props.$full ? '100%' : '1220px')};
    margin: 0 auto;
    padding-top: ${props => (props.$pt ? props.$pt + 'px' : 0)};
    background-color: ${props => (props.$bgc ? props.$bgc : 'none')};

    @media (max-width: 960px) {
        padding-top: 8px;
    }
`

export default Container
