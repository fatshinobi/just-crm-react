import { render, screen } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";
import SidebarSwitcher from './SidebarSwitcher';

jest.mock('./appointments/Create', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'appointment_create' });
    };
});

test('renders correct component for /companies/appointment/create', () => {
    render(
        <MemoryRouter initialEntries={["/companies/appointment/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('appointment_create')).toBeInTheDocument();
});
