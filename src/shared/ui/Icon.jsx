import styled from 'styled-components'
import { IconMap } from '../icon'

const IconComponentWrapper = styled.span`
    color: ${props => (props.$color ? props.$color : '#000000')};
    cursor: pointer;
`

export default function Icon({ name, color, width = 38, height = 38, className }) {
    const Icon = IconMap[name]

    return (
        <IconComponentWrapper $color={color} className={className}>
            <Icon width={width} height={height} />
        </IconComponentWrapper>
    )
}
