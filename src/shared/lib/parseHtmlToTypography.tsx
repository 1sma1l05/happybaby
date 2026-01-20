import { Typography } from '@/shared/ui';
import { TypographyColor, TypographyVariant, TypographyWeight } from '../ui/typography/types/types';
import parse, { DOMNode, Element, domToReact } from 'html-react-parser';

export const parseHtmlToTypography = (html: string, color?: TypographyColor, variant?: TypographyVariant, weight?: TypographyWeight): React.ReactNode => {
    return parse(html, {
        replace(domNode: DOMNode) {
            if (!(domNode instanceof Element)) return;
            const { name, children, attribs } = domNode;
            if (name === 'strong') {
                return (
                    <Typography color={color} variant={variant || "bodyText"} weight="bold">
                        {domToReact(children as unknown as DOMNode[])}
                    </Typography>
                );
            }
            if (name === 'p') {
                return (
                    <Typography color={color} variant={variant || "bodyText"} weight={weight || "regular"}>
                        {domToReact(children as unknown as DOMNode[])}
                    </Typography>
                );
            }
            if (name === 'img') {
                const { src, alt } = attribs;

                return (
                    <img
                        src={src}
                        alt={alt ?? ''}
                        style={{ maxWidth: '100%', height: 'auto' }}
                    />
                );
            }
            if (name === 'br') {
                return <br />;
            }
        },
    });
};
