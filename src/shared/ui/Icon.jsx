import styled from 'styled-components'
import { IconMap } from '../icon'

const IconComponent = styled.img`
    color: ${props => (props.$color ? props.$color : '#000000')};

    &:hover {
        color: #f50e30;
    }
`

export default function Icon({ name, color, width = 38, height = 38 }) {
    const iconName = IconMap[name]

    return <IconComponent src={iconName} color={color} width={width} height={height} />
}
