import { toast } from 'sonner';

export const handleFindStore = (productName: string = 'Sprite') => {
  if (!navigator.geolocation) {
    toast.error('Geolocation is not supported by your browser', {
      description: 'Please search manually or try a different browser.',
    });
    return;
  }

  const toastId = toast.loading('Locating nearby stores...', {
    description: `Finding the closest place to get your ${productName}.`,
  });

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      toast.success('Location found! Opening map...', { 
        id: toastId,
        style: { background: '#00FF7F', color: '#000', border: 'none' }
      });
      
      // Open Google Maps with a search for supermarkets or convenience stores near the user's location
      const query = encodeURIComponent(`supermarket OR convenience store OR grocery store`);
      window.open(`https://www.google.com/maps/search/${query}/@${latitude},${longitude},15z`, '_blank');
    },
    (error) => {
      let errorMessage = 'Unable to retrieve your location.';
      if (error.code === error.PERMISSION_DENIED) {
        errorMessage = 'Location permission was denied. Please enable it in your browser settings.';
      }
      toast.error(errorMessage, { id: toastId });
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }
  );
};
