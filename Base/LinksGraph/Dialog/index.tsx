import MuiDialog from '@mui/material/Dialog';
import { styled } from '@mui/material/styles';

import { Layout } from 'Base/LinksGraph/Layout';

type DialogPropsType = {
  open: boolean;
  onClose: () => void;
  title?: string;
  content: string;
};

const ThemedDialog = styled(MuiDialog)(({ theme }) => ({
  '& .MuiPaper-root': {
    'background-color': 'var(--color-surface)',
    'max-width': '700px',
    margin: '16px',
    width: 'calc(100% - 32px)',
    color: 'var(--color-text)',
    '& .content': {
      margin: 0,
      padding: '40px 20px',
      'max-width': 'none',
      [theme.breakpoints.up('md')]: {
        padding: '40px',
      },
      '& ul': {
        'padding-left': '4px',
      },
      '& li': {
        display: 'block',
      },
    },
  },
}));

export const Dialog = ({ onClose, open, title, content }: DialogPropsType) => {
  return (
    <ThemedDialog fullWidth onClose={onClose} open={open}>
      <Layout title={title}>
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </Layout>
    </ThemedDialog>
  );
};
