import { Container, Typography, Box, Button, Card, CardActionArea, CardContent, CardActions, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import TuneIcon from '@mui/icons-material/Tune'
import BoltIcon from '@mui/icons-material/Bolt'
import SecurityIcon from '@mui/icons-material/Security'
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat'
import CastForEducation from '@mui/icons-material/CastForEducation'
import DnsIcon from '@mui/icons-material/Dns'

export default function Home() {
  const [selectedCard, setSelectedCard] = useState<number | null>(null)
  const cards = [
    {
      title: 'Controls',
      icon: <TuneIcon fontSize="large" color="primary" />,
      description: 'PACER interfaces with a diverse range of energy control systems, extending from grid operational technology (OT) to commercial HVAC and residential end devices.',
      image: 'controls2.png',
      imageAlt: 'Diagram showing PACER bridging grid operational technology, commercial HVAC, and residential end devices',
    },
    {
      title: 'Cybersecurity',
      icon: <SecurityIcon fontSize="large" color="primary" />,
      description: 'Closed-loop emulation environments to develop and demonstrate novel technologies that improve cyber security posture for hardwired and cloud-connected devices.',
      image: 'cyber-76097.png',
      imageAlt: 'Cybersecurity testing infrastructure showing network security layers and threat detection systems',
    },
    {
      title: 'DERMS and Microgrid',
      icon: <BoltIcon fontSize="large" color="primary" />,
      description: 'Interfaces with commercial-off-the-shelf DERMS for lab or field testing of microgrid control, demand response, and grid integration scenarios.',
      image: 'illustration_military_base_microgrid.png',
      imageAlt: 'Illustration of a military base microgrid showing distributed energy resources and control systems',
    },
    {
      title: 'Thermal Energy Systems',
      icon: <DeviceThermostatIcon fontSize="large" color="primary" />,
      description: 'Testing and validation of thermal energy systems including district systems, advanced HVAC, and thermal storage solutions.',
      image: 'themal-systems.png',
      imageAlt: 'Thermal energy systems diagram showing buildings connected to district energy systems, advanced HVAC, and thermal storage solutions',
    },
    {
      title: 'Data Centers',
      icon: <DnsIcon fontSize="large" color="primary" />,
      description: 'PACER accelerates the deployment of emerging data center technologies by providing a high-fidelity emulation environment to rigorously test and verify cooling strategies against the Controls Validation Protocol (CVP) before they touch live critical infrastructure.',
      image: '101315.jpg',
      imageAlt: 'A blade server in the High-Performance Computing Data Center at the Energy Systems Integration Facility (Photo by Joe DelNero / NLR 101315)',
    },
    {
      title: 'Workforce Training',
      icon: <CastForEducation fontSize="large" color="primary" />,
      description: 'Hands-on workforce training programs for cyber security, buildings automation, and grid-interactive systems.',
      image: 'iconnect.png',
      imageAlt: 'Training session showing participants learning building automation and grid-interactive systems',
    },
  ]
  const selectedCapability = selectedCard === null ? null : cards[selectedCard]
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Box sx={{ display: 'flex', gap: 0, mb: 4 }}>
          <Box
            sx={{
              background: '#025589',
              borderTopLeftRadius: 8,
              borderBottomLeftRadius: 8,
              borderTopRightRadius: 0,
              borderBottomRightRadius: 0,
              borderRight: '4px solid #0c7c59',
              p: 4,
              position: 'relative',
              flex: 1,
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'e1e1e1',
                borderTopLeftRadius: 8,
                borderBottomLeftRadius: 8,
                borderTopRightRadius: 0,
                borderBottomRightRadius: 0,
              },
            }}
          >
            <Box sx={{ position: 'relative', zIndex: 1, color: 'white' }}>
              <Typography variant="h2" component="h1" gutterBottom>
                Platform for Advanced Controls Evaluation and Research (PACER) 
              </Typography>
              <Typography variant="h3" component="h2" gutterBottom>
                What is PACER?
              </Typography>
              <Typography variant="body1" paragraph>
                PACER is a suitcase size, collection of device and supervisory commercial off-the-shelf control equipment and custom hardware used to emulate an entire facility’s control environment in a lab or in the field.
              </Typography>
              <Typography variant="h3" component="h2" gutterBottom>
                Why is PACER important?
              </Typography>
              <Typography variant="body1" paragraph>
                It fills a gap and is a gymnasium where AI can interact and train itself with real systems leading to rapid innovation. Applications are broad: cyber, resilience, enabling more power, workforce training and more!
              </Typography>
              <Typography variant="h3" component="h2" gutterBottom>
                Software
              </Typography>
              <Typography variant="body1" paragraph>
                <ul>
                  <li>Virtual building web service</li>
                  <li>Automated workflows to source buildings from BuildStock, URBANopt, Modelica, etc</li>
                  <li>DevOps&mdash;cloud deployment resources</li>
                  <li>Operational technology interfaces (eg BACnet, OpenADR) so virtual buildings communicate like real ones</li>
                </ul>
              </Typography>

              <Typography variant="h3" component="h2" gutterBottom>
                Hardware-in-the-Loop
              </Typography>
              <Typography variant="body1" paragraph>
                <ul>
                  <li>Data and communication infrastructure</li>
                  <li>Custom electronics: bench controllers connect real control systems to simulation</li>
                </ul>
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              borderRadius: 0,
              position: 'relative',
              flex: 1,
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
              borderTopRightRadius: 8,
              borderBottomRightRadius: 8,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img 
              src={`${import.meta.env.BASE_URL}images/banner.png`}
              alt="Banner" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain'
              }} 
            />
          </Box>
        </Box>

        <Box sx={{ mt: 4, mb: 4, bgcolor: '#2b303a', p: 3, borderRadius: 2, boxShadow: 1 }}>
          <Typography variant="body1" sx={{ color: 'white' }}>
            PACER is operated and extended by multidisciplinary teams of engineers, researchers, and technicians who design experiments, maintain the lab stack, interpret results, and translate findings into deployable control strategies, making PACER a combination of software, physical testbed, and skilled human expertise rather than a standalone code repository, testbed, or one-off project.
          </Typography>
        </Box>

        <Typography variant="h2" component="h2" gutterBottom sx={{ mt: 4 }} id="capabilities">
         Capabilities
        </Typography>

        <Box sx={{ mt: 2, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 2, alignItems: 'stretch' }}>
          {cards.map((card, i) => (
            <Box key={card.title} sx={{ display: 'flex' }}>
              <Card elevation={3} sx={{ display: 'flex', flexDirection: 'column', height: 260, width: '100%' }}>
                <CardActionArea onClick={() => setSelectedCard(i)} aria-label={`Learn more about ${card.title}`} sx={{ flexGrow: 1, display: 'flex', alignItems: 'flex-start' }}>
                  <CardContent sx={{ width: '100%' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      {card.icon}
                      <Typography variant="h3" component="h3" sx={{ whiteSpace: 'normal', wordBreak: 'break-word', m: 0 }}>{card.title}</Typography>
                    </Box>
                  </CardContent>
                </CardActionArea>
                <CardActions>
                  <Button size="small" onClick={() => setSelectedCard(i)} aria-label={`Learn more about ${card.title}`}>Learn more</Button>
                </CardActions>
              </Card>
            </Box>
          ))}
        </Box>

        <Dialog open={selectedCapability !== null} onClose={() => setSelectedCard(null)} maxWidth="md" fullWidth aria-labelledby="capability-dialog-title" aria-describedby="capability-dialog-description">
          {selectedCapability && (
            <>
              <DialogTitle id="capability-dialog-title">{selectedCapability.title}</DialogTitle>
              <DialogContent>
                <Typography variant="body1" paragraph id="capability-dialog-description">
                  {selectedCapability.description}
                </Typography>
                <Box sx={{ mt: 2, textAlign: 'center' }}>
                  <img src={`${import.meta.env.BASE_URL}images/${selectedCapability.image}`} alt={selectedCapability.imageAlt} style={{ maxWidth: '100%', height: 'auto', borderRadius: 8 }} />
                </Box>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setSelectedCard(null)}>Close</Button>
              </DialogActions>
            </>
          )}
        </Dialog>

             <Typography variant="h2" component="h2" gutterBottom sx={{ mt: 4 }} id="active-work">
       Active Work
        </Typography>
        <Box sx={{ 
          bgcolor: 'white', 
          borderRadius: 2, 
          p: 3, 
          boxShadow: 1,
          border: '1px solid',
          borderColor: 'divider'
        }}>
            <Typography variant="body1" paragraph>
                <ul>
                  <li><a href='https://github.com/NREL/alfalfa'>Alfalfa Repo on GitHub</a> </li>
                  <li><a href='https://github.com/NREL/alfalfa/wiki/Related-Repos'>Alfalfa Wiki</a> </li>
                  <li><a href='https://github.com/NREL/boptest-service'>BOPTEST Service</a></li>
                </ul>
              </Typography>
        </Box>


             <Typography variant="h2" component="h2" gutterBottom sx={{ mt: 4 }} id="history">
       History
        </Typography>
        <Box sx={{ 
          width: '100%', 
          mt: 2, 
          mb: 4,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px',
          borderRadius: 2,
          overflow: 'hidden'
        }}>
          <img 
            src={`${import.meta.env.BASE_URL}images/timeline.png`}
            alt="History Timeline" 
            style={{ 
              width: '100%', 
              height: 'auto',
              display: 'block'
            }} 
          />
        </Box>


        <Box sx={{ mt: 3 }}>
          <Button variant="contained" component={Link} to="/virtual-tour">
            Take the Virtual Tour
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
