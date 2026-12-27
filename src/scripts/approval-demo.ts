// The "Allow this action?" sample on the Beat the Clock page. It only changes
// what this window shows: no request, no storage.
const looks = {
  ask: { title: 'An AI wants to publish this change', mark: 'M22 13v13M22 34v.5', note: 'Sample only. Nothing really publishes.' },
  sent: { title: 'Approved, so it goes live', mark: 'M13 23l7 7 12-14', note: 'You made the call. Demo only, so nothing was published.' },
  held: { title: 'Stopped. The site stays the same', mark: 'M14 16l16 16M30 16L14 32', note: 'The draft waits here until you change it. Demo only.' },
};

export function initApprovalDemos(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-approval-demo]').forEach((demo) => {
    if (demo.dataset.approvalEnhanced === 'true') return;
    demo.dataset.approvalEnhanced = 'true';
    const buttons = Array.from(demo.querySelectorAll<HTMLButtonElement>('[data-approval-step]'));
    demo.hidden = false;
    buttons.forEach((button) => button.addEventListener('click', () => {
      const step = button.dataset.approvalStep as keyof typeof looks;
      demo.dataset.step = step;
      demo.querySelector('[data-approval-title]')!.textContent = looks[step].title;
      demo.querySelector('[data-approval-mark]')!.setAttribute('d', looks[step].mark);
      demo.querySelector('[data-approval-note]')!.textContent = looks[step].note;
      demo.querySelector<HTMLTextAreaElement>('[data-approval-draft]')!.readOnly = step === 'sent';
      buttons.forEach((candidate) => { candidate.hidden = (candidate.dataset.approvalStep === 'ask') === (step === 'ask'); });
      // The pressed button just left, so focus moves to the one that replaced it.
      buttons.find((candidate) => !candidate.hidden)?.focus();
    }));
  });
}
