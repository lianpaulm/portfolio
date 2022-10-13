export const base = {
  fonts: {
    heading: "'Poppins', sans-serif",
    body: "'Poppins', sans-serif",
    heading2: "'Lato', sans-serif",
    body2: "'Suez One', serif",
  },
  borderRadius: '4px',
  transition: '250ms',
  shadow: ['-10px 0px 30px -15px #333'],
  maxWidth: '1000px',
};

export const main = {
  primary: '#5928E5',
  secondary: '#FAEAFF',
  accent: '#ffffff',
  heading: '#000000',
  text: '#333333',
};

const size = {
  mobile: '600px',
  tablet: '768px',
  laptop: '980px',
  desktop: '1440',
};

export const device = {
  mobile: `(max-width: ${size.mobile})`,
  tablet: `(max-width: ${size.tablet})`,
  laptop: `(max-width: ${size.laptop})`,
  desktop: `(max-width: ${size.desktop})`,
};
