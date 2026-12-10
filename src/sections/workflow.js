/** @jsx jsx */
import { jsx } from 'theme-ui';
import { Container, Grid, Box, Heading, Text } from 'theme-ui';
import SectionHeader from 'components/section-header';

import PatternBG from 'assets/patternBG.png';
import ArrowOdd from 'assets/arrowOdd.svg';
import ArrowEven from 'assets/arrowEven.svg';

const data = [
  {
    id: 1,
    title: 'First Step:',
    text:
      "Begin by removing the sock liner from your athletic shoe. (Make sure that it is clean and dry) Then position the Our Arch Wing™ on the liner with the heel extension close to the center of the heel and the fold line running aling the instep as shown. (Use a pen to outline the arch area on the sock liner to preserve the postion)",
    align: 'left',
  },
  {
    id: 2,
    title: 'Second Step:',
    text:
      "Now use the safety pin to loosen the backing on the double adhesive provided. Stick it to the underside of the arch area and adhere it to the sock liner following your outline.",
    align: 'left',
  },
  {
    id: 3,
    title: 'Third Step:',
    text:
      "Lastly, bend the Our Arch Wing™ aling the fold line and slide the liner back into your shoe. Note: The Our Arch Wing™ insert will take on the shape of your food after one use. It's best to being use with a lace up shoe.",
    align: 'left',
  },
  // {
  //   id: 4,
  //   title: 'How it should look:',
  //   text:
  //     'The Insert should sit flush in your shoe.',
  // },
];

export default function WorkFlow() {
  return (
    <section sx={styles.workflow} id="workflow">
      <Container>
        <SectionHeader
          slogan="How to install the Our Arch Wing™ Insert:"
          title="Installation in three easy steps"
          isWhite={true}
        />

        <Grid sx={styles.grid}>
          {data.map((item) => (
            <Box sx={styles.card} key={item.id}>
              <Box sx={styles.iconBox}>
                {`${item.id}`}
              </Box>
              <Box sx={styles.wrapper}>
                <Heading sx={styles.wrapper.title}>
                  {item.title}
                </Heading>
                <Text sx={styles.wrapper.subTitle}>
                  {item.text}
                </Text>

              </Box>

            </Box>
          ))}

        </Grid>
      </Container>

    </section>
  );
}

const styles = {
  workflow: {
    backgroundColor: 'red',
    backgroundImage: `url(${PatternBG})`,
    backgroundRepeat: `no-repeat`,
    backgroundPosition: 'center center',
    backgroundSize: 'cover',
    position: 'relative',
    py: [8, null, 9, null, null, 10],
  },
  grid: {
    mb: -1,
    pt: 0,
    gridGap: [
      '35px 0',
      null,
      '45px 30px',
      null,
      '50px 25px',
      null,
      null,
      '50px 65px',
    ],
    gridTemplateColumns: [
      'repeat(1,1fr)',
      null,
      'repeat(2,1fr)',
      null,
      'repeat(3,1fr)',
    ],
    maxWidth: '1200px',
    mx: 'auto',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    textAlign: 'center',
    width: ['100%', '80%', '100%'],
    mx: 'auto',
    px: [4, null, null, 0],
    '&::before': {
      position: 'absolute',
      content: '""',
      top: 0,
      right: -130,
      backgroundRepeat: `no-repeat`,
      backgroundPosition: 'center center',
      width: 215,
      height: 60,
      '@media screen and (max-width:1220px)': {
        display: 'none',
      },
    },
    '&:nth-of-type(2n-1)::before': {
      backgroundImage: `url(${ArrowOdd})`,
    },
    '&:nth-of-type(2n)::before': {
      backgroundImage: `url(${ArrowEven})`,
      top: 17,
    },
    '&:last-child::before': {
      display: 'none',
    },
  },

  iconBox: {
    width: ['50px', null, '60px', null, null, '70px'],
    height: ['50px', null, '60px', null, null, '70px'],
    flexShrink: 0,
    borderRadius: [15, null, 23, null, null, 30],
    backgroundColor: 'white',
    display: 'flex',
    alignItems: 'center',
    mb: [5, null, null, null, null, 6],
    mx: 'auto',
    fontSize: [6, null, 7, null, null, '30px'],
    fontWeight: 700,
    justifyContent: 'center',
    color: '#234582',
  },
  wrapper: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    mt: '-5px',
    title: {
      fontSize: [3, null, 4, null, null, 5],
      color: 'white',
      lineHeight: [1.4, null, null, null, null, 1.55],
      pr: [0, null, null, null, null, 2],
      mb: [2, 3],
    },

    subTitle: {
      fontSize: 1,
      fontWeight: 400,
      lineHeight: [1.85, null, null, 1.9, 2],
      color: 'white',
      opacity: 0.75,
      pr: [0, null, null, null, null, 5],
    },
  },
};
