import { Box, Stack } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { LeaderboardCard } from "@/components/Leaderboard/LeaderboardCard";
import { PodiumCard } from "@/components/Leaderboard/PodiumCard";
import { useGameProvider } from "@/providers/GameProvider";
import { IRank } from "@/types/model/IRank.model";

import { LeaderboardProps } from "./types";

export const Leaderboard: FC<LeaderboardProps> = ({ rankings }) => {
  const { countableQuestionIndex } = useGameProvider();

  const [gold, silver, bronze] = rankings.slice(0, 3);
  const podium: (IRank | undefined)[] = [silver, gold, bronze];
  const others = rankings.slice(3);

  return (
    <Stack spacing="1.2cqw" sx={{ height: "100%", minHeight: 0 }}>
      <Stack
        component="ol"
        direction="row"
        flexShrink={0}
        justifyContent="space-between"
        alignItems="flex-end"
        spacing="1.7cqw"
        sx={{ height: "16cqw", paddingX: "0.4cqw" }}>
        {podium.map((item, index) =>
          item ? <PodiumCard key={item.id} ranking={item} /> : <Box key={index} flex={1} />,
        )}
      </Stack>
      <Stack
        component="ol"
        start={4}
        flex={1}
        spacing="0.6cqw"
        sx={{ minHeight: 0, overflowY: "auto", padding: "0.4cqw" }}>
        {others.map(item => (
          <LeaderboardCard
            key={item.id}
            ranking={item}
            showPositionChange={!!countableQuestionIndex && countableQuestionIndex > 0}
          />
        ))}
      </Stack>
    </Stack>
  );
};
