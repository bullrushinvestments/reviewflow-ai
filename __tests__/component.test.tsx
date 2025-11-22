import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContentComponent } from '../ContentComponent'; // Replace with the actual path
import * as api from '../api'; // Replace with the actual path to your API module

jest.mock('../api'); // Mock the API module

describe('ContentComponent', () => {
  const mockContent = {
    id: '123',
    title: 'Test Content',
    body: 'This is test content.',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state initially', () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(null);
    render(<ContentComponent contentId="123" />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it('fetches and displays content successfully', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
      expect(screen.getByText(/This is test content./i)).toBeInTheDocument();
    });
  });

  it('displays error message when fetching content fails', async () => {
    (api.fetchContent as jest.Mock).mockRejectedValue(new Error('Failed to fetch'));
    render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Error fetching content/i)).toBeInTheDocument();
    });
  });

  it('displays a default message when content is not found', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(null);
    render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Content not found/i)).toBeInTheDocument();
    });
  });

  it('allows user to edit the content', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /Edit/i });
    fireEvent.click(editButton);

    const titleInput = await findByRole('textbox', { name: /Title/i });
    const bodyTextarea = await findByRole('textbox', { name: /Body/i });

    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });
    fireEvent.change(bodyTextarea, { target: { value: 'Updated Body' } });

    (api.updateContent as jest.Mock).mockResolvedValue({ ...mockContent, title: 'Updated Title', body: 'Updated Body' });

    const saveButton = screen.getByRole('button', { name: /Save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateContent).toHaveBeenCalledWith('123', { ...mockContent, title: 'Updated Title', body: 'Updated Body' });
      expect(screen.getByText(/Updated Title/i)).toBeInTheDocument();
      expect(screen.getByText(/Updated Body/i)).toBeInTheDocument();
    });
  });

  it('cancels editing and reverts to original content', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /Edit/i });
    fireEvent.click(editButton);

    const titleInput = await findByRole('textbox', { name: /Title/i });
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    fireEvent.click(cancelButton);

    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });
  });

  it('displays error message when updating content fails', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /Edit/i });
    fireEvent.click(editButton);

    const titleInput = await findByRole('textbox', { name: /Title/i });
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });

    (api.updateContent as jest.Mock).mockRejectedValue(new Error('Failed to update'));

    const saveButton = screen.getByRole('button', { name: /Save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText(/Error updating content/i)).toBeInTheDocument();
    });
  });

  it('is accessible', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { container } = render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });
    await expect(container).toBeAccessible();
  });

  it('handles empty content ID gracefully', async () => {
    render(<ContentComponent contentId="" />);
    await waitFor(() => {
      expect(screen.getByText(/Content not found/i)).toBeInTheDocument();
    });
    expect(api.fetchContent).not.toHaveBeenCalled();
  });

  it('updates content on successful save', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    (api.updateContent as jest.Mock).mockResolvedValue({ ...mockContent, title: 'Updated Title' });

    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Edit/i }));

    const titleInput = await findByRole('textbox', { name: /Title/i });
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });

    fireEvent.click(screen.getByRole('button', { name: /Save/i }));

    await waitFor(() => {
      expect(screen.getByText(/Updated Title/i)).toBeInTheDocument();
    });
  });

  it('calls fetchContent with the correct contentId', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    render(<ContentComponent contentId="456" />);
    await waitFor(() => {
      expect(api.fetchContent).toHaveBeenCalledWith('456');
    });
  });

  it('displays loading state during content update', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    (api.updateContent as jest.Mock).mockImplementation(() => new Promise(() => {})); // Simulate a long-running update

    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Edit/i }));

    const titleInput = await findByRole('textbox', { name: /Title/i });
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });

    fireEvent.click(screen.getByRole('button', { name: /Save/i }));

    expect(screen.getByText(/Updating/i)).toBeInTheDocument();
  });

  it('focuses on the first input field when edit mode is enabled', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Edit/i }));

    const titleInput = await findByRole('textbox', { name: /Title/i });
    expect(titleInput).toHaveFocus();
  });
});

import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContentComponent } from '../ContentComponent'; // Replace with the actual path
import * as api from '../api'; // Replace with the actual path to your API module

jest.mock('../api'); // Mock the API module

describe('ContentComponent', () => {
  const mockContent = {
    id: '123',
    title: 'Test Content',
    body: 'This is test content.',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state initially', () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(null);
    render(<ContentComponent contentId="123" />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it('fetches and displays content successfully', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
      expect(screen.getByText(/This is test content./i)).toBeInTheDocument();
    });
  });

  it('displays error message when fetching content fails', async () => {
    (api.fetchContent as jest.Mock).mockRejectedValue(new Error('Failed to fetch'));
    render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Error fetching content/i)).toBeInTheDocument();
    });
  });

  it('displays a default message when content is not found', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(null);
    render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Content not found/i)).toBeInTheDocument();
    });
  });

  it('allows user to edit the content', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /Edit/i });
    fireEvent.click(editButton);

    const titleInput = await findByRole('textbox', { name: /Title/i });
    const bodyTextarea = await findByRole('textbox', { name: /Body/i });

    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });
    fireEvent.change(bodyTextarea, { target: { value: 'Updated Body' } });

    (api.updateContent as jest.Mock).mockResolvedValue({ ...mockContent, title: 'Updated Title', body: 'Updated Body' });

    const saveButton = screen.getByRole('button', { name: /Save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(api.updateContent).toHaveBeenCalledWith('123', { ...mockContent, title: 'Updated Title', body: 'Updated Body' });
      expect(screen.getByText(/Updated Title/i)).toBeInTheDocument();
      expect(screen.getByText(/Updated Body/i)).toBeInTheDocument();
    });
  });

  it('cancels editing and reverts to original content', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /Edit/i });
    fireEvent.click(editButton);

    const titleInput = await findByRole('textbox', { name: /Title/i });
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    fireEvent.click(cancelButton);

    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });
  });

  it('displays error message when updating content fails', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /Edit/i });
    fireEvent.click(editButton);

    const titleInput = await findByRole('textbox', { name: /Title/i });
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });

    (api.updateContent as jest.Mock).mockRejectedValue(new Error('Failed to update'));

    const saveButton = screen.getByRole('button', { name: /Save/i });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText(/Error updating content/i)).toBeInTheDocument();
    });
  });

  it('is accessible', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { container } = render(<ContentComponent contentId="123" />);
    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });
    await expect(container).toBeAccessible();
  });

  it('handles empty content ID gracefully', async () => {
    render(<ContentComponent contentId="" />);
    await waitFor(() => {
      expect(screen.getByText(/Content not found/i)).toBeInTheDocument();
    });
    expect(api.fetchContent).not.toHaveBeenCalled();
  });

  it('updates content on successful save', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    (api.updateContent as jest.Mock).mockResolvedValue({ ...mockContent, title: 'Updated Title' });

    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Edit/i }));

    const titleInput = await findByRole('textbox', { name: /Title/i });
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });

    fireEvent.click(screen.getByRole('button', { name: /Save/i }));

    await waitFor(() => {
      expect(screen.getByText(/Updated Title/i)).toBeInTheDocument();
    });
  });

  it('calls fetchContent with the correct contentId', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    render(<ContentComponent contentId="456" />);
    await waitFor(() => {
      expect(api.fetchContent).toHaveBeenCalledWith('456');
    });
  });

  it('displays loading state during content update', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    (api.updateContent as jest.Mock).mockImplementation(() => new Promise(() => {})); // Simulate a long-running update

    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Edit/i }));

    const titleInput = await findByRole('textbox', { name: /Title/i });
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });

    fireEvent.click(screen.getByRole('button', { name: /Save/i }));

    expect(screen.getByText(/Updating/i)).toBeInTheDocument();
  });

  it('focuses on the first input field when edit mode is enabled', async () => {
    (api.fetchContent as jest.Mock).mockResolvedValue(mockContent);
    const { getByRole, findByRole } = render(<ContentComponent contentId="123" />);

    await waitFor(() => {
      expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Edit/i }));

    const titleInput = await findByRole('textbox', { name: /Title/i });
    expect(titleInput).toHaveFocus();
  });
});