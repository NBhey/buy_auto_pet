import styled from 'styled-components'
import { IconMap } from '../icon'

const IconComponentWrapper = styled.span`
    color: ${props => (props.$color ? props.$color : '#000000')};
    cursor: pointer;

    &:hover {
        color: #f50e30;
    }
`

export default function Icon({ name, color, width = 38, height = 38 }) {
    const Icon = IconMap[name]

    return (
        <IconComponentWrapper $color={color}>
            <Icon width={width} height={height} />
        </IconComponentWrapper>
    )
}
