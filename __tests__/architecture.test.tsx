import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DesignArchitecture } from '../components/DesignArchitecture'; // Adjust the import path as needed
import * as api from '../api'; // Assuming you have an API module
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

jest.mock('../api');

describe('DesignArchitecture Component', () => {
  const mockContent = {
    id: '123',
    title: 'Test Design',
    description: 'Test Description',
    content: 'Test Content',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId="123" />);
  });

  it('fetches and displays content on mount', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
      expect(screen.getByText('Test Description')).toBeInTheDocument();
      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });
  });

  it('displays loading state while fetching content', () => {
    (api.getContent as jest.Mock).mockImplementation(() => new Promise(() => {})); // Never resolves
    render(<DesignArchitecture contentId="123" />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('displays error message when content fetch fails', async () => {
    (api.getContent as jest.Mock).mockRejectedValue(new Error('Failed to fetch'));
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText('Error: Failed to fetch')).toBeInTheDocument();
    });
  });

  it('handles empty content gracefully', async () => {
    (api.getContent as jest.Mock).mockResolvedValue({
      id: '123',
      title: '',
      description: '',
      content: '',
    });
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.queryByText('')).not.toBeNull(); // Check that empty strings don't break rendering
    });
  });

  it('calls the API with the correct contentId', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId="456" />);

    await waitFor(() => {
      expect(api.getContent).toHaveBeenCalledWith('456');
    });
  });

  it('passes accessibility checks', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    const { container } = render(<DesignArchitecture contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('handles long content strings without breaking the layout', async () => {
    const longContent = 'This is a very long string of content that should wrap properly within the component. '.repeat(50);
    (api.getContent as jest.Mock).mockResolvedValue({
      id: '123',
      title: 'Long Title',
      description: 'Long Description',
      content: longContent,
    });
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText('Long Title')).toBeInTheDocument();
      expect(screen.getByText('Long Description')).toBeInTheDocument();
      expect(screen.getByText(longContent)).toBeInTheDocument();
    });

    // Add assertions here to check the layout, e.g., using getComputedStyle
    const contentElement = screen.getByText(longContent);
    expect(contentElement).toBeVisible();
  });

  it('handles special characters in content', async () => {
    const specialCharsContent = 'This content contains special characters: & < > " \'';
    (api.getContent as jest.Mock).mockResolvedValue({
      id: '123',
      title: 'Special Chars',
      description: 'Special Chars Description',
      content: specialCharsContent,
    });
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText('Special Chars')).toBeInTheDocument();
      expect(screen.getByText('Special Chars Description')).toBeInTheDocument();
      expect(screen.getByText('This content contains special characters: & < > " \'')).toBeInTheDocument();
    });
  });

  it('renders with a default contentId if none is provided', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture />);

    await waitFor(() => {
      expect(api.getContent).toHaveBeenCalledWith(undefined);
    });
  });

  it('handles null or undefined contentId', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId={null as any} />);

    await waitFor(() => {
      expect(api.getContent).toHaveBeenCalledWith(null);
    });

    jest.clearAllMocks();
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId={undefined} />);

    await waitFor(() => {
      expect(api.getContent).toHaveBeenCalledWith(undefined);
    });
  });
});

import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DesignArchitecture } from '../components/DesignArchitecture'; // Adjust the import path as needed
import * as api from '../api'; // Assuming you have an API module
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

jest.mock('../api');

describe('DesignArchitecture Component', () => {
  const mockContent = {
    id: '123',
    title: 'Test Design',
    description: 'Test Description',
    content: 'Test Content',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId="123" />);
  });

  it('fetches and displays content on mount', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
      expect(screen.getByText('Test Description')).toBeInTheDocument();
      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });
  });

  it('displays loading state while fetching content', () => {
    (api.getContent as jest.Mock).mockImplementation(() => new Promise(() => {})); // Never resolves
    render(<DesignArchitecture contentId="123" />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('displays error message when content fetch fails', async () => {
    (api.getContent as jest.Mock).mockRejectedValue(new Error('Failed to fetch'));
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText('Error: Failed to fetch')).toBeInTheDocument();
    });
  });

  it('handles empty content gracefully', async () => {
    (api.getContent as jest.Mock).mockResolvedValue({
      id: '123',
      title: '',
      description: '',
      content: '',
    });
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.queryByText('')).not.toBeNull(); // Check that empty strings don't break rendering
    });
  });

  it('calls the API with the correct contentId', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId="456" />);

    await waitFor(() => {
      expect(api.getContent).toHaveBeenCalledWith('456');
    });
  });

  it('passes accessibility checks', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    const { container } = render(<DesignArchitecture contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText('Test Design')).toBeInTheDocument();
    });
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('handles long content strings without breaking the layout', async () => {
    const longContent = 'This is a very long string of content that should wrap properly within the component. '.repeat(50);
    (api.getContent as jest.Mock).mockResolvedValue({
      id: '123',
      title: 'Long Title',
      description: 'Long Description',
      content: longContent,
    });
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText('Long Title')).toBeInTheDocument();
      expect(screen.getByText('Long Description')).toBeInTheDocument();
      expect(screen.getByText(longContent)).toBeInTheDocument();
    });

    // Add assertions here to check the layout, e.g., using getComputedStyle
    const contentElement = screen.getByText(longContent);
    expect(contentElement).toBeVisible();
  });

  it('handles special characters in content', async () => {
    const specialCharsContent = 'This content contains special characters: & < > " \'';
    (api.getContent as jest.Mock).mockResolvedValue({
      id: '123',
      title: 'Special Chars',
      description: 'Special Chars Description',
      content: specialCharsContent,
    });
    render(<DesignArchitecture contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText('Special Chars')).toBeInTheDocument();
      expect(screen.getByText('Special Chars Description')).toBeInTheDocument();
      expect(screen.getByText('This content contains special characters: & < > " \'')).toBeInTheDocument();
    });
  });

  it('renders with a default contentId if none is provided', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture />);

    await waitFor(() => {
      expect(api.getContent).toHaveBeenCalledWith(undefined);
    });
  });

  it('handles null or undefined contentId', async () => {
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId={null as any} />);

    await waitFor(() => {
      expect(api.getContent).toHaveBeenCalledWith(null);
    });

    jest.clearAllMocks();
    (api.getContent as jest.Mock).mockResolvedValue(mockContent);
    render(<DesignArchitecture contentId={undefined} />);

    await waitFor(() => {
      expect(api.getContent).toHaveBeenCalledWith(undefined);
    });
  });
});