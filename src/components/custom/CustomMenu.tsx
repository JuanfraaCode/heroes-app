import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from  "../ui/navigation-menu"
import { Link } from "react-router"


export const CustomMenu = () => {

  return (
    <NavigationMenu>
    <NavigationMenuList>
      {/* Home */}
      <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link to="/">Inicio</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    {/* Search */}
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link to="/search">Buscar superhéroes</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
  )
}
