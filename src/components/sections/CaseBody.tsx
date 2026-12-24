import { IntroWords } from '@/components/motion/IntroWords';
import Markdoc, { Tag, type Config, type Node } from '@markdoc/markdoc';
import Image from 'next/image';
import React, { createElement, type ReactNode } from 'react';
import { getImage } from '@/lib/work';

/* Текст кейсу з Keystatic (Markdoc) іде в тому порядку, як його написано в адмінці:
   абзаци, заголовки, списки й картинки по черзі. Кожен вузол має власний компонент нижче,
   щоб стилі брались із токенів, без довільних значень. */

/* Абзац лише з жирним текстом (`**Ідея**`) — це підзаголовок розділу, як пише авторка в адмінці. */
function isBoldLine(node: Node) {
  const inline = node.children[0];
  return inline?.children.length === 1 && inline.children[0].type === 'strong';
}

const config: Config = {
  nodes: {
    paragraph: {
      transform(node, cfg) {
        if (isBoldLine(node)) {
          return new Tag('CaseSubheading', {}, node.children[0].children[0].transformChildren(cfg));
        }
        return new Tag('CaseParagraph', {}, node.transformChildren(cfg));
      },
    },
    heading: {
      children: ['inline'],
      attributes: { level: { type: Number, required: true } },
      transform: (node, cfg) =>
        new Tag('CaseHeading', node.transformAttributes(cfg), node.transformChildren(cfg)),
    },
    list: {
      children: ['item'],
      attributes: { ordered: { type: Boolean, default: false } },
      transform: (node, cfg) =>
        new Tag('CaseList', node.transformAttributes(cfg), node.transformChildren(cfg)),
    },
    item: {
      children: ['inline', 'list'],
      transform: (node, cfg) => new Tag('CaseItem', {}, node.transformChildren(cfg)),
    },
    link: {
      children: ['strong', 'em', 'text'],
      attributes: { href: { type: String, required: true }, title: { type: String } },
      transform: (node, cfg) =>
        new Tag('CaseLink', node.transformAttributes(cfg), node.transformChildren(cfg)),
    },
    image: {
      attributes: { src: { type: String, required: true }, alt: { type: String }, title: { type: String } },
      transform: (node, cfg) => new Tag('CaseImage', node.transformAttributes(cfg), []),
    },
  },
};

/* Заголовок із простого тексту виходить по словах, з форматуванням усередині — цілим. */
function headingContent(children: ReactNode) {
  const parts = React.Children.toArray(children);
  return parts.every((part) => typeof part === 'string')
    ? { children: <IntroWords scroll text={parts.join('')} /> }
    : { children, 'data-reveal': 'item' };
}

function CaseSubheading({ children }: { children?: ReactNode }) {
  return <h2 className="pt-4 font-ui text-lead font-medium text-accent" {...headingContent(children)} />;
}

function CaseParagraph({ children }: { children?: ReactNode }) {
  return <p data-reveal="item" className="text-body text-text md:text-lead md:font-light">{children}</p>;
}

function CaseHeading({ level, children }: { level: number; children?: ReactNode }) {
  const tag = level <= 2 ? 'h2' : 'h3';
  return createElement(
    tag,
    {
      ...headingContent(children),
      className:
        level <= 2
          ? 'pt-4 font-heading text-heading-sm md:text-heading-md lg:text-heading'
          : 'pt-4 font-ui text-lead font-medium text-accent',
    },
  );
}

function CaseList({ ordered, children }: { ordered?: boolean; children?: ReactNode }) {
  return createElement(
    ordered ? 'ol' : 'ul',
    {
      className: `flex flex-col gap-2 pl-6 text-body text-text md:text-lead md:font-light ${
        ordered ? 'list-decimal' : 'list-disc'
      }`,
    },
    children,
  );
}

function CaseItem({ children }: { children?: ReactNode }) {
  return <li data-reveal="item">{children}</li>;
}

function CaseLink({ href, children }: { href: string; children?: ReactNode }) {
  return (
    <a
      href={href}
      className="rounded-control text-text underline decoration-1 underline-offset-4 hover:text-accent active:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
    >
      {children}
    </a>
  );
}

/* Картинка в Markdoc стоїть усередині абзацу, тому обгортка `span`, а не `div`.
   Усі картинки в тексті на всю ширину колонки, незалежно від пропорцій. */
async function CaseImage({ src, alt }: { src: string; alt?: string }) {
  const image = await getImage(src);
  if (!image) return null;

  return (
    <span data-reveal="photo" data-parallax="float" className="block w-full">
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={alt ?? ''}
        unoptimized={image.unoptimized}
        sizes="(min-width: 1024px) 66vw, (min-width: 768px) 75vw, 100vw"
        className="h-auto w-full rounded-card border border-line"
      />
    </span>
  );
}

const components = {
  CaseSubheading,
  CaseParagraph,
  CaseHeading,
  CaseList,
  CaseItem,
  CaseLink,
  CaseImage,
};

/** Текст кейсу: вузли Markdoc у порядку документа. */
export function CaseBody({ source }: { source: string }) {
  const tree = Markdoc.transform(Markdoc.parse(source), config);
  return (
    <div className="flex flex-col gap-6">
      {Markdoc.renderers.react(tree, React, { components })}
    </div>
  );
}
