import styled from 'styled-components'

const Container = styled.div`
    max-width: ${props => (props.$full ? '100%' : '1220px')};
    margin: 0 auto;
`

export default Container
