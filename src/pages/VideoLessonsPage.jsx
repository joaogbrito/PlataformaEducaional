import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';
import { videoLessons, disciplines } from '../data/mockData';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.offWhite};
`;

const VideoContent = styled.div`
  padding: 2rem 0 4rem;
`;

const PageTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 2rem;
`;

const FilterBar = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  padding: 0.5rem 1rem;
  border: 2px solid ${props => props.$active ? props.theme.colors.gold : props.theme.colors.lightGray};
  background-color: ${props => props.$active ? props.theme.colors.gold : props.theme.colors.white};
  color: ${props => props.$active ? props.theme.colors.white : props.theme.colors.darkBlue};
  border-radius: ${props => props.theme.borderRadius.md};
  font-weight: ${props => props.theme.fontWeights.medium};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${props => props.theme.colors.gold};
  }
`;

const VideoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const VideoCard = styled(Card)`
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${props => props.theme.shadows.xl};
  }
`;

const Thumbnail = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: ${props => props.theme.borderRadius.md};
  margin-bottom: 1rem;
`;

const VideoTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.5rem;
`;

const VideoMeta = styled.div`
  display: flex;
  gap: 1rem;
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
  margin-bottom: 0.75rem;
`;

const VideoDescription = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
  line-height: 1.5;
  margin-bottom: 1rem;
`;

const VideoLessonsPage = () => {
  const navigate = useNavigate();
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');

  const filteredLessons = selectedDiscipline === 'all'
    ? videoLessons
    : videoLessons.filter(lesson => lesson.disciplineId === selectedDiscipline);

  return (
    <PageWrapper>
      <Header variant="dashboard" />
      <VideoContent>
        <Container>
          <PageTitle>Videoaulas</PageTitle>

          <FilterBar>
            <FilterButton
              $active={selectedDiscipline === 'all'}
              onClick={() => setSelectedDiscipline('all')}
            >
              Todas
            </FilterButton>
            {disciplines.map(discipline => (
              <FilterButton
                key={discipline.id}
                $active={selectedDiscipline === discipline.id}
                onClick={() => setSelectedDiscipline(discipline.id)}
              >
                {discipline.name}
              </FilterButton>
            ))}
          </FilterBar>

          <VideoGrid>
            {filteredLessons.map(lesson => (
              <VideoCard key={lesson.id}>
                <Thumbnail src={lesson.thumbnail} alt={lesson.title} />
                <VideoTitle>{lesson.title}</VideoTitle>
                <VideoMeta>
                  <span>⏱ {lesson.duration}</span>
                  <span>📊 {lesson.level}</span>
                </VideoMeta>
                <VideoDescription>{lesson.description}</VideoDescription>
                <Button
                  variant="primary"
                  size="small"
                  onClick={() => navigate(`/videoaulas/${lesson.id}`)}
                >
                  Assistir Aula
                </Button>
              </VideoCard>
            ))}
          </VideoGrid>
        </Container>
      </VideoContent>
    </PageWrapper>
  );
};

export default VideoLessonsPage;
