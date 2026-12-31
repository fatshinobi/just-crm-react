import { render, screen } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";
import SidebarSwitcher from './SidebarSwitcher';

jest.mock('./appointments/Create', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'appointment_create' });
    };
});

jest.mock('./appointments/Edit', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'appointment_edit' });
    };
});

jest.mock('./appointments/Show', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'appointment_show' });
    };
});

jest.mock('./SearchPanel', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'search_panel' });
    };
});

jest.mock('./Sidebar', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'sidebar' });
    };
});

jest.mock('./companies/CompaniesTagsSidebar', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'companies_tags_sidebar' });
    };
});

jest.mock('./companies/Edit', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'company_edit' });
    };
});

jest.mock('./companies/Show', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'company_show' });
    };
});

jest.mock('./companies/Create', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'company_create' });
    };
});

jest.mock('./EditTags', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'edit_tags' });
    };
});

jest.mock('./attachments/Create', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'attachment_create' });
    };
});

jest.mock('./attachments/Edit', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'attachment_edit' });
    };
});

jest.mock('./people/Create', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'person_create' });
    };
});

jest.mock('./company_person/Create', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'company_person_create' });
    };
});

jest.mock('./people/Edit', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'person_edit' });
    };
});

jest.mock('./people/Show', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'person_show' });
    };
});

jest.mock('./company_person/Edit', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'company_person_edit' });
    };
});

jest.mock('./person_company/Create', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'person_company_create' });
    };
});

jest.mock('./person_company/Edit', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'person_company_edit' });
    };
});

jest.mock('./people/PeopleTagsSidebar', () => {
    const React = require('react');

    return function MockComponent() {
        return React.createElement('div', { 'data-testid': 'people_tags_sidebar' });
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

test('renders correct component for /companies', () => {
    render(
        <MemoryRouter initialEntries={["/companies"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('search_panel')).toBeInTheDocument();
    expect(screen.getByTestId('sidebar')).toBeInTheDocument();
    expect(screen.getByTestId('companies_tags_sidebar')).toBeInTheDocument();
});

test('renders correct component for /company/edit', () => {
    render(
        <MemoryRouter initialEntries={["/company/edit"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('company_edit')).toBeInTheDocument();
});

test('renders correct component for /company/show', () => {
    render(
        <MemoryRouter initialEntries={["/company/show"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('company_show')).toBeInTheDocument();
});

test('renders correct component for /company/create', () => {
    render(
        <MemoryRouter initialEntries={["/company/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('company_create')).toBeInTheDocument();
});

test('renders correct component for /company/details', () => {
    render(
        <MemoryRouter initialEntries={["/company/details"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('company_show')).toBeInTheDocument();
});

test('renders correct component for /company/appointments/create', () => {
    render(
        <MemoryRouter initialEntries={["/company/appointments/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('appointment_create')).toBeInTheDocument();
});

test('renders correct component for /company/appointments/edit', () => {
    render(
        <MemoryRouter initialEntries={["/company/appointments/edit"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('appointment_edit')).toBeInTheDocument();
});

test('renders correct component for /company/attachments/create', () => {
    render(
        <MemoryRouter initialEntries={["/company/attachments/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('attachment_create')).toBeInTheDocument();
});

test('renders correct component for /company/attachments/edit', () => {
    render(
        <MemoryRouter initialEntries={["/company/attachments/edit"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('attachment_edit')).toBeInTheDocument();
});

test('renders correct component for /dashboard/appointments/show', () => {
    render(
        <MemoryRouter initialEntries={["/dashboard/appointments/show"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('appointment_show')).toBeInTheDocument();
});

test('renders correct component for /dashboard/appointments/edit', () => {
    render(
        <MemoryRouter initialEntries={["/dashboard/appointments/edit"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('appointment_edit')).toBeInTheDocument();
});

test('renders correct component for /dashboard/appointments/create', () => {
    render(
        <MemoryRouter initialEntries={["/dashboard/appointments/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('appointment_create')).toBeInTheDocument();
});

test('renders correct component for /person/tags', () => {
    render(
        <MemoryRouter initialEntries={["/person/tags"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('edit_tags')).toBeInTheDocument();
});

test('renders correct component for /opportunity/tags', () => {
    render(
        <MemoryRouter initialEntries={["/opportunity/tags"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('edit_tags')).toBeInTheDocument();
});

test('renders correct component for /company/tags', () => {
    render(
        <MemoryRouter initialEntries={["/company/tags"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('edit_tags')).toBeInTheDocument();
});

test('renders correct component for /company_person/edit', () => {
    render(
        <MemoryRouter initialEntries={["/company_person/edit"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('company_person_edit')).toBeInTheDocument();
});

test('renders correct component for /company_person/create', () => {
    render(
        <MemoryRouter initialEntries={["/company_person/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('company_person_create')).toBeInTheDocument();
});

test('renders correct component for /person_company/edit', () => {
    render(
        <MemoryRouter initialEntries={["/person_company/edit"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('person_company_edit')).toBeInTheDocument();
});

test('renders correct component for /person_company/create', () => {
    render(
        <MemoryRouter initialEntries={["/person_company/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('person_company_create')).toBeInTheDocument();
});

test('renders correct component for /people/appointment/create', () => {
    render(
        <MemoryRouter initialEntries={["/people/appointment/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('appointment_create')).toBeInTheDocument();
});

test('renders correct component for /person/show', () => {
    render(
        <MemoryRouter initialEntries={["/person/show"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('person_show')).toBeInTheDocument();
});

test('renders correct component for /people', () => {
    render(
        <MemoryRouter initialEntries={["/people"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('search_panel')).toBeInTheDocument();
    expect(screen.getByTestId('sidebar')).toBeInTheDocument();
    expect(screen.getByTestId('people_tags_sidebar')).toBeInTheDocument();
});

test('renders correct component for /person/create', () => {
    render(
        <MemoryRouter initialEntries={["/person/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('person_create')).toBeInTheDocument();
});

test('renders correct component for /person/edit', () => {
    render(
        <MemoryRouter initialEntries={["/person/edit"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('person_edit')).toBeInTheDocument();
});

test('renders correct component for /person/appointments/create', () => {
    render(
        <MemoryRouter initialEntries={["/person/appointments/create"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('appointment_create')).toBeInTheDocument();
});

test('renders correct component for /person/appointments/edit', () => {
    render(
        <MemoryRouter initialEntries={["/person/appointments/edit"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('appointment_edit')).toBeInTheDocument();
});

test('renders correct component for /person/appointments/show', () => {
    render(
        <MemoryRouter initialEntries={["/person/appointments/show"]}>
            <SidebarSwitcher />
        </MemoryRouter>
    );

    expect(screen.getByTestId('sidebar')).toBeInTheDocument();
});
