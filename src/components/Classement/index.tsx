import { Stack } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { RankItem } from "@/components/Classement/RankItem";
import { TopCard } from "@/components/Classement/TopCard";
import { useGameProvider } from "@/providers/GameProvider";

import { IClassementProps } from "./types";

export const Classement: FC<IClassementProps> = ({ rankingList }) => {
  const { countableQuestionIndex } = useGameProvider();

  const [gold, silver, bronze] = rankingList.slice(0, 3);
  const podium = [silver, gold, bronze].filter(Boolean);
  const others = rankingList.slice(3);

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
        {podium.map(item => (
          <TopCard key={item.id} rank={item} />
        ))}
      </Stack>
      <Stack
        component="ol"
        start={4}
        flex={1}
        spacing="0.6cqw"
        sx={{ minHeight: 0, overflowY: "auto", padding: "0.4cqw" }}>
        {others.map(item => (
          <RankItem
            key={item.id}
            rank={item}
            showPositionChange={!!countableQuestionIndex && countableQuestionIndex > 0}
          />
        ))}
      </Stack>
    </Stack>
  );
};
