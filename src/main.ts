import { Apple, AppWindow, ArrowRight, ChevronDown, ChevronsLeftRightEllipsis, createIcons, GraduationCap, Headset, Home, LandPlot, LayoutTemplate, Mail, MapPin, Menu, MoveUpRight, Phone, Play, Settings, Sparkles, SquareCode, Star, User, Wallpaper, X } from 'lucide';
import './style.css'
// import { createIcons, Home, User, Settings } from 'lucide';



async function loadComponent(path: string) {
  const res = await fetch(path);
  return await res.text();
}

async function loadDataComponents() {
  const elements = document.querySelectorAll('[data-component]')

  for (const el of elements) {
    const path = el.getAttribute('data-component')!;
    console.log(`Loading component from: ${path}`);
    el.innerHTML = await loadComponent(`/src/components/${path}`);
  }
}

function navbarMobileToggle() {
  const toggle = document.querySelector('[data-toggle="mobile-menu"]') as HTMLElement;
  const menu = document.querySelector('#mobile-menu') as HTMLElement;
  const icon = toggle.querySelector('span') as HTMLElement;

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isExpanded));

    if (isExpanded) {
      menu.classList.add('menu-close');
      menu.classList.remove('menu-open');
      icon.classList.add('icon-rotate-back');
      icon.classList.remove('icon-rotate');

      setTimeout(() => {
        menu.classList.add('hidden');
        menu.classList.remove('menu-close');
      }, 300);
    } else {
      menu.classList.remove('hidden');
      menu.classList.add('menu-open');
      icon.classList.add('icon-rotate');
      icon.classList.remove('icon-rotate-back');
    }

    icon.classList.toggle('[data-lucide="menu"]');
    icon.classList.toggle('[data-lucide="x"]');
  });
}

function initializeFAQ() {
  const triggers = document.querySelectorAll('.faq-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', function (this: HTMLElement) {
      const faqItem = this.closest('.faq-item');
      if (!faqItem) return;

      const content = faqItem.querySelector('.faq-content') as HTMLElement;
      const icon = faqItem.querySelector('.faq-icon') as HTMLElement;
      const isExpanded = this.getAttribute('aria-expanded') === 'true';

      // Close all other FAQs
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          const otherTrigger = item.querySelector('.faq-trigger') as HTMLElement;
          const otherContent = item.querySelector('.faq-content') as HTMLElement;
          const otherIcon = item.querySelector('.faq-icon') as HTMLElement;

          otherTrigger.setAttribute('aria-expanded', 'false');
          otherContent.style.maxHeight = '0';
          otherIcon.style.transform = 'rotate(0deg)';
        }
      });

      // Toggle current FAQ
      if (isExpanded) {
        this.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = '0';
        icon.style.transform = 'rotate(0deg)';
      } else {
        this.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
        icon.style.transform = 'rotate(180deg)';
      }
    });
  });
}

async function loadPage() {


  const layout = await loadComponent('/src/layouts/main.html')
  document.querySelector<HTMLDivElement>('#app')!.innerHTML = layout;

  const page = await loadComponent('/src/pages/home.html')
  document.querySelector<HTMLDivElement>('#content')!.innerHTML = page;

  await loadDataComponents()

  // Initialize icons
  createIcons({
    icons: {
      Home, User, Settings, Menu, X, ChevronDown, Star, Play, Apple, Sparkles, Headset, ArrowRight, LandPlot,
      GraduationCap, MoveUpRight,
      LayoutTemplate,
      SquareCode,
      AppWindow,
      Mail,
      Phone,
      MapPin,

    }
  });

  navbarMobileToggle()
  initializeFAQ()
}

loadPage()
