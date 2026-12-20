import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

test('renders the simulated data notice and empty dashboard', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /discover the weather/i })).toBeInTheDocument();
  expect(screen.getByText('SIMULATED WEATHER DATA – NOT REAL-TIME')).toBeInTheDocument();
  expect(screen.getByText(/where would you like to check/i)).toBeInTheDocument();
});

test('validates empty and one-character searches', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /^search$/i }));
  expect(screen.getByRole('alert')).toHaveTextContent('Please enter a city name.');

  fireEvent.change(screen.getByRole('textbox', { name: /search city/i }), {
    target: { value: 'A' },
  });
  fireEvent.click(screen.getByRole('button', { name: /^search$/i }));
  expect(screen.getByRole('alert')).toHaveTextContent('City name must contain at least two characters.');
});

test.each(['Chennai', 'Madurai', 'London', 'A made-up town'])(
  'generates all weather cards for %s',
  async (city) => {
    const { container } = render(<App />);

    fireEvent.change(screen.getByRole('textbox', { name: /search city/i }), {
      target: { value: city },
    });
    fireEvent.click(screen.getByRole('button', { name: /^search$/i }));

    expect(screen.getByRole('status')).toHaveTextContent('Generating simulated weather');
    expect(container.querySelector('.loading_orbit')).not.toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: city })).toBeInTheDocument();
    expect(screen.getByLabelText('Primary weather conditions')).toBeInTheDocument();
    expect(screen.getByLabelText('Weather details')).toBeInTheDocument();
    expect(screen.getByText('Humidity')).toBeInTheDocument();
    expect(screen.getByText('Wind')).toBeInTheDocument();
    expect(screen.getByText('Air quality')).toBeInTheDocument();
    expect(screen.getByText('Pressure')).toBeInTheDocument();
    expect(screen.getByText('Visibility')).toBeInTheDocument();
    expect(screen.getByText('Cloud coverage')).toBeInTheDocument();
    expect(screen.getByText('UV index')).toBeInTheDocument();
    expect(screen.getByText('Dew point')).toBeInTheDocument();
    expect(screen.getByText('Sunrise')).toBeInTheDocument();
    expect(screen.getByText('Sunset')).toBeInTheDocument();
  }
);

test('re-generates weather from the refresh button and preserves recent searches', async () => {
  render(<App />);
  fireEvent.change(screen.getByRole('textbox', { name: /search city/i }), {
    target: { value: 'Tokyo' },
  });
  fireEvent.click(screen.getByRole('button', { name: /^search$/i }));
  await screen.findByRole('heading', { name: 'Tokyo' });

  fireEvent.click(screen.getByRole('button', { name: 'Generate new weather' }));
  expect(screen.getByRole('status')).toHaveTextContent('Generating simulated weather');
  await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
  expect(screen.getByRole('button', { name: 'Tokyo' })).toBeInTheDocument();
});
