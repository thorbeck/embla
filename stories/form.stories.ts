import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '../src/styles/tokens.css';
import '../src/styles/form.css';
import '../src/styles/button.css';

const meta: Meta = {
  title: 'Forms and input',
  parameters: {
    docs: {
      description: {
        component:
          'CSS-only composition for native labels and controls. No custom Field element or form state is introduced.',
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const TextFields: Story = {
  render: () => {
    const form = document.createElement('form');
    form.innerHTML = `
      <div class="embla-field">
        <label class="embla-label" for="profile-name">Name</label>
        <input
          id="profile-name"
          class="embla-control"
          name="name"
          required
          aria-describedby="profile-name-hint"
        >
        <p id="profile-name-hint" class="embla-hint">Use the name you prefer.</p>
      </div>
      <div class="embla-field">
        <label class="embla-label" for="profile-bio">Bio</label>
        <textarea id="profile-bio" class="embla-control" name="bio"></textarea>
      </div>
      <div class="embla-field">
        <label class="embla-label" for="profile-role">Role</label>
        <select id="profile-role" class="embla-control" name="role">
          <option>Designer</option>
          <option>Developer</option>
        </select>
      </div>
    `;
    form.style.display = 'grid';
    form.style.gap = '1rem';
    form.style.maxWidth = '28rem';
    return form;
  },
};

export const Choices: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'grid';
    container.style.gap = '1rem';
    container.innerHTML = `
      <fieldset class="embla-choice-group">
        <legend>Plan</legend>
        <div class="embla-choice-list">
          <label class="embla-choice-row">
            <input class="embla-choice" type="radio" name="plan" value="basic" checked>
            Basic
          </label>
          <label class="embla-choice-row">
            <input class="embla-choice" type="radio" name="plan" value="plus">
            Plus
          </label>
        </div>
      </fieldset>
      <label class="embla-choice-row">
        <input class="embla-choice" type="checkbox" name="updates" checked>
        Receive updates
      </label>
      <label class="embla-choice-row">
        <input class="embla-choice" type="checkbox" name="disabled-example" disabled>
        Disabled native option
      </label>
    `;
    return container;
  },
};

export const ValidationAndReset: Story = {
  render: () => {
    const form = document.createElement('form');
    form.style.display = 'grid';
    form.style.gap = '1rem';
    form.style.maxWidth = '28rem';
    form.innerHTML = `
      <div class="embla-field">
        <label class="embla-label" for="email">
          Email <span class="embla-label-required" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          class="embla-control"
          name="email"
          type="email"
          required
          aria-invalid="true"
          aria-describedby="email-hint email-error"
        >
        <p id="email-hint" class="embla-hint">Use a complete email address.</p>
        <p id="email-error" class="embla-error" role="alert">Enter a valid email address.</p>
      </div>
      <div style="display:flex; gap:0.5rem">
        <button class="embla-brand embla-accent embla-size-m" type="submit">Save</button>
        <button class="embla-brand embla-outlined embla-size-m" type="reset">Reset</button>
      </div>
    `;
    return form;
  },
};
