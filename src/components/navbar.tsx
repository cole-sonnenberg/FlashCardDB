import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useLocation } from 'react-router-dom';

// Regular nav links, render as direct buttons on desktop, listed in mobile menu
const navLinks = [
  { label: 'Search', path: '/search' },
  { label: 'Longevity Predictor', path: '/calculate-success' },
];

const navBtnSx = (active: boolean) => ({
  color: 'white',
  fontFamily: "'Barlow Condensed', sans-serif",
  fontWeight: 700,
  fontSize: '1rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase' as const,
  px: 2,
  py: 0.75,
  borderRadius: 2,
  border: '1px solid',
  borderColor: active ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.15)',
  backgroundColor: active ? 'rgba(255,255,255,0.12)' : 'transparent',
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderColor: 'rgba(255,255,255,0.4)',
  },
  transition: 'all 0.15s ease',
});

function Navbar() {
  const location = useLocation();
  const [anchorElCompare, setAnchorElCompare] = React.useState<null | HTMLElement>(null);
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        zIndex: 1100,
        background: 'linear-gradient(90deg, #0f172a 0%, #1e293b 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ gap: 1 }}>

          {/* DESKTOP: logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
            <Box
              component="img"
              src="/images/Logo.png"
              alt="FACEOFF logo"
              sx={{ height: 56, display: { xs: 'none', md: 'flex' }, mr: 3 }}
            />
          </Link>

          {/* Mobile hamburger */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="navigation menu"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              color="inherit"
              onClick={(e) => setAnchorElNav(e.currentTarget)}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={() => setAnchorElNav(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              keepMounted
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {navLinks.map((page) => (
                <MenuItem key={page.label} component={Link} to={page.path} onClick={() => setAnchorElNav(null)}>
                  <Typography sx={{ textAlign: 'center' }}>{page.label}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* MOBILE: logo */}
          <Link to="/" style={{ display: 'flex', flexGrow: 1, alignItems: 'center' }}>
            <Box
              component="img"
              src="/images/Logo.png"
              alt="FACEOFF logo"
              sx={{ height: 48, display: { xs: 'flex', md: 'none' } }}
            />
          </Link>

          {/* Desktop nav buttons */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {navLinks.map((page) => (
              <Button
                key={page.label}
                component={Link}
                to={page.path}
                sx={navBtnSx(location.pathname === page.path)}
              >
                {page.label}
              </Button>
            ))}

            <Menu
              anchorEl={anchorElCompare}
              open={Boolean(anchorElCompare)}
              onClose={() => setAnchorElCompare(null)}
            >
            </Menu>
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
