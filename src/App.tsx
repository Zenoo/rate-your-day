import { SITE_BASE_PATH } from './sitePath.mts';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Routes from './Routes';
import Page from './components/Page';

import 'react-lazy-load-image-component/src/effects/blur.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import 'aos/dist/aos.css';

const App = () => {
  return (
    <Page>
      <BrowserRouter basename={SITE_BASE_PATH}>
        <Routes />
      </BrowserRouter>
    </Page>
  );
};

export default App;
