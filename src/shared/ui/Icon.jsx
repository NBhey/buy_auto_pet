import styled from 'styled-components'
import { IconMap } from '../icon'

const IconComponentWrapper = styled.span`
    color: ${props => (props.$color ? props.$color : '#000000')};

    &:hover {
        color: #f50e30;
    }
`

export default function Icon({ name, color, width = 38, height = 38 }) {
    console.log(IconMap[name])
    const Icon = IconMap[name]

    return (
        <IconComponentWrapper $color={color}>
            <Icon width={width} height={height} />
        </IconComponentWrapper>
    )
}
