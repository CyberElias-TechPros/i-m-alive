import { Box, Card, CardContent, Typography, Stack, Chip, Link as MuiLink, Divider } from '@mui/material';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import SpaRoundedIcon from '@mui/icons-material/SpaRounded';
import CloudDoneRoundedIcon from '@mui/icons-material/CloudDoneRounded';
import { PageHeader } from '../components/PageHeader';
import { LEARNING_ITEMS, PRINCIPLES } from '../lib/content';
import { db } from '../db/database';
import { useLiveQuery } from 'dexie-react-hooks';
import { useLanguage, translate } from '../i18n';

export default function Learning() {
  const [lang] = useLanguage();
  const community =
    useLiveQuery(() => db.library.orderBy('addedAt').reverse().toArray(), []) ?? [];
  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.learn.title')}
        subtitle={translate(lang, 'page.learn.subtitle')}
      />

      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
        Nature-based principles
      </Typography>
      <Stack spacing={1.5} sx={{ mb: 3 }}>
        {PRINCIPLES.map((p) => (
          <Card key={p.id} variant="outlined" sx={{ borderLeft: '4px solid', borderColor: 'primary.main' }}>
            <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1} alignItems="flex-start">
                <SpaRoundedIcon color="primary" />
                <Box>
                  <Typography fontWeight={700}>{p.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {p.body}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <Divider sx={{ mb: 2 }}>
        <Chip icon={<MenuBookRoundedIcon />} label="Open-access library" />
      </Divider>

      <Stack spacing={1.5}>
        {LEARNING_ITEMS.map((item) => (
          <Card key={item.id} variant="outlined">
            <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                <MenuBookRoundedIcon color="primary" />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontWeight={700}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ my: 0.5 }}>
                    {item.summary}
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Chip size="small" label={item.topic} color="primary" variant="outlined" />
                    <Chip size="small" label={item.source} variant="outlined" />
                    <Chip size="small" label={item.license} variant="outlined" />
                    {item.url && (
                      <MuiLink
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="hover"
                        sx={{ display: 'inline-flex', alignItems: 'center', fontSize: 13 }}
                      >
                        Visit source <OpenInNewRoundedIcon sx={{ fontSize: 14, ml: 0.25 }} />
                      </MuiLink>
                    )}
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>

      {community.length > 0 && (
        <>
          <Divider sx={{ mb: 2, mt: 1 }}>
            <Chip
              icon={<CloudDoneRoundedIcon />}
              label="Community content packs"
            />
          </Divider>
          <Stack spacing={1.5}>
            {community.map((item) => (
              <Card key={item.id} variant="outlined">
                <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                  <Stack direction="row" spacing={1.5} alignItems="flex-start">
                    <CloudDoneRoundedIcon color="success" />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography fontWeight={700}>{item.title}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ my: 0.5 }}>
                        {item.body}
                      </Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        <Chip
                          size="small"
                          label={item.type}
                          color="primary"
                          variant="outlined"
                        />
                        {item.packName && (
                          <Chip size="small" label={item.packName} variant="outlined" />
                        )}
                        {item.source && (
                          <Chip size="small" label={item.source} variant="outlined" />
                        )}
                        {item.url && (
                          <MuiLink
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            underline="hover"
                            sx={{ display: 'inline-flex', alignItems: 'center', fontSize: 13 }}
                          >
                            Visit source <OpenInNewRoundedIcon sx={{ fontSize: 14, ml: 0.25 }} />
                          </MuiLink>
                        )}
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </>
      )}

      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
        These are open-access references summarised for education only and are not a
        substitute for professional medical advice. See ATTRIBUTIONS.md for licence
        details.
      </Typography>
    </Box>
  );
}
