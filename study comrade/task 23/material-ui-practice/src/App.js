import React, { useState, useRef } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Card,
  CardContent,
  CardActions,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormLabel,
  Grid,
  Box,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Home as HomeIcon,
  Info as InfoIcon,
  ContactMail as ContactIcon,
  ArrowBackIos as ArrowBackIosIcon,
  ArrowForwardIos as ArrowForwardIosIcon,
  Close as CloseIcon
} from '@mui/icons-material';

// Carousel component
const ImageCarousel = () => {
  const images = [
    'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e',
    'https://images.unsplash.com/photo-1551782450-a2132b4ba21d',
    'https://images.unsplash.com/photo-1522770179533-24471fcdba45',
    'https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <Box sx={{ position: 'relative', maxWidth: 600, margin: 'auto', overflow: 'hidden' }}>
      <Box
        component="img"
        src={`${images[currentIndex]}?w=600&h=400&fit=crop&auto=format`}
        alt={`Slide ${currentIndex + 1}`}
        sx={{ width: '100%', height: 400, objectFit: 'cover' }}
      />
      <IconButton
        onClick={prevSlide}
        sx={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', color: 'white', backgroundColor: 'rgba(0,0,0,0.5)' }}
      >
        <ArrowBackIosIcon />
      </IconButton>
      <IconButton
        onClick={nextSlide}
        sx={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', color: 'white', backgroundColor: 'rgba(0,0,0,0.5)' }}
      >
        <ArrowForwardIosIcon />
      </IconButton>
    </Box>
  );
};

// Main App component
function App() {
  // State for accordion
  const [expanded, setExpanded] = useState(false);

  // State for form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    subscription: false,
    plan: '',
    comments: ''
  });

  // State for form errors
  const [errors, setErrors] = useState({});

  // State for uncontrolled input
  const uncontrolledInputRef = useRef(null);

  // State for dialog and notifications
  const [openDialog, setOpenDialog] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Handle accordion change
  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });

    // Clear error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Form validation
  const validateForm = () => {
    let tempErrors = {};
    tempErrors.name = formData.name ? '' : 'Name is required';
    tempErrors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ? '' : 'Email is not valid';
    tempErrors.age = formData.age ? '' : 'Age is required';
    tempErrors.plan = formData.plan ? '' : 'Please select a plan';

    setErrors(tempErrors);
    return Object.values(tempErrors).every(x => x === '');
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Form submitted:', formData);
      setOpenSnackbar(true);
      setSnackbarMessage('Form submitted successfully!');
      
      // Show uncontrolled input value
      if (uncontrolledInputRef.current) {
        console.log('Uncontrolled input value:', uncontrolledInputRef.current.value);
        setSnackbarMessage(`Form submitted! Uncontrolled input: ${uncontrolledInputRef.current.value}`);
      }
    } else {
      console.log('Form has errors');
      setOpenSnackbar(true);
      setSnackbarMessage('Please fix form errors');
    }
  };

  // Handle uncontrolled form submission
  const handleUncontrolledSubmit = (e) => {
    e.preventDefault();
    if (uncontrolledInputRef.current) {
      setOpenDialog(true);
    }
  };

  return (
    <div className="App">
      {/* Header */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Material-UI Practice
          </Typography>
          <Button color="inherit" startIcon={<HomeIcon />}>Home</Button>
          <Button color="inherit" startIcon={<InfoIcon />}>About</Button>
          <Button color="inherit" startIcon={<ContactIcon />}>Contact</Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4 }}>
        {/* Cards Section */}
        <Typography variant="h4" component="h2" gutterBottom>
          Card Components
        </Typography>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5" component="div">
                  Card 1
                </Typography>
                <Typography sx={{ mb: 1.5 }} color="text.secondary">
                  Material-UI Card
                </Typography>
                <Typography variant="body2">
                  This is an example of a Material-UI card component with some sample content.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small">Learn More</Button>
              </CardActions>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5" component="div">
                  Card 2
                </Typography>
                <Typography sx={{ mb: 1.5 }} color="text.secondary">
                  Another Card Example
                </Typography>
                <Typography variant="body2">
                  Cards are surfaces that display content and actions on a single topic.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small">Share</Button>
                <Button size="small">Explore</Button>
              </CardActions>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5" component="div">
                  Card 3
                </Typography>
                <Typography sx={{ mb: 1.5 }} color="text.secondary">
                  Card with Actions
                </Typography>
                <Typography variant="body2">
                  Cards can contain multiple actions represented by buttons or links.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small">Save</Button>
                <Button size="small">Cancel</Button>
              </CardActions>
            </Card>
          </Grid>
        </Grid>

        {/* Accordion Section */}
        <Typography variant="h4" component="h2" gutterBottom>
          Accordion Components
        </Typography>
        <Box sx={{ mb: 4 }}>
          <Accordion expanded={expanded === 'panel1'} onChange={handleAccordionChange('panel1')}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Accordion Item 1</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                This is the content of the first accordion item. Accordions are useful for organizing content in a collapsible manner.
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion expanded={expanded === 'panel2'} onChange={handleAccordionChange('panel2')}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Accordion Item 2</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                This is the content of the second accordion item. You can put any content here, including forms, images, or other components.
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion expanded={expanded === 'panel3'} onChange={handleAccordionChange('panel3')}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Accordion Item 3</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                This is the content of the third accordion item. Accordions help save space while still providing access to additional content.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </Box>

        {/* Carousel Section */}
        <Typography variant="h4" component="h2" gutterBottom>
          Image Carousel
        </Typography>
        <Box sx={{ mb: 4 }}>
          <ImageCarousel />
        </Box>

        {/* Forms Section */}
        <Typography variant="h4" component="h2" gutterBottom>
          Forms & Validation
        </Typography>

        {/* Controlled Form */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" component="h3" gutterBottom>
            Controlled Inputs with Validation
          </Typography>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  error={!!errors.name}
                  helperText={errors.name}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  error={!!errors.email}
                  helperText={errors.email}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleInputChange}
                  error={!!errors.age}
                  helperText={errors.age}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!errors.plan}>
                  <InputLabel>Plan</InputLabel>
                  <Select
                    name="plan"
                    value={formData.plan}
                    label="Plan"
                    onChange={handleInputChange}
                  >
                    <MenuItem value="basic">Basic</MenuItem>
                    <MenuItem value="pro">Pro</MenuItem>
                    <MenuItem value="enterprise">Enterprise</MenuItem>
                  </Select>
                  {errors.plan && <Typography variant="caption" color="error">{errors.plan}</Typography>}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Checkbox
                      name="subscription"
                      checked={formData.subscription}
                      onChange={handleInputChange}
                    />
                  }
                  label="Subscribe to newsletter"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl component="fieldset">
                  <FormLabel component="legend">Preferred Contact Method</FormLabel>
                  <RadioGroup row name="contactMethod" onChange={handleInputChange}>
                    <FormControlLabel value="email" control={<Radio />} label="Email" />
                    <FormControlLabel value="phone" control={<Radio />} label="Phone" />
                    <FormControlLabel value="text" control={<Radio />} label="Text" />
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Comments"
                  name="comments"
                  value={formData.comments}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" color="primary">
                  Submit Controlled Form
                </Button>
              </Grid>
            </Grid>
          </form>
        </Paper>

        {/* Uncontrolled Form */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" component="h3" gutterBottom>
            Uncontrolled Input Example
          </Typography>
          <form onSubmit={handleUncontrolledSubmit}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={8}>
                <TextField
                  fullWidth
                  label="Uncontrolled Input"
                  inputRef={uncontrolledInputRef}
                  defaultValue="Initial value"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Button type="submit" variant="outlined" color="primary">
                  Show Value
                </Button>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Container>

      {/* Footer */}
      <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'white', py: 3, mt: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="h6" align="center" gutterBottom>
            Material-UI Practice App
          </Typography>
          <Typography variant="body2" align="center">
            This is a comprehensive example of Material-UI components including headers, footers, cards, accordions, carousels, and forms.
          </Typography>
        </Container>
      </Box>

      {/* Dialog for uncontrolled input */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Uncontrolled Input Value</DialogTitle>
        <DialogContent>
          <Typography>
            The value of the uncontrolled input is: {uncontrolledInputRef.current?.value}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar 
        open={openSnackbar} 
        autoHideDuration={6000} 
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setOpenSnackbar(false)} severity="info" sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default App;