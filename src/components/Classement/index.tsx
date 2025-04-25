import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { RankItem } from "@/components/Classement/RankItem";
import { TopCard } from "@/components/Classement/TopCard";
import { rankingDataList } from "@/core/mock/rankingDataList";

import {
  ListRankingWrapper,
  classementListWrapperStyle,
  otherRankingListStyle,
  podiumStyle,
  topCardStyle,
} from "./style";
import { IClassementProps } from "./types";

export const Classement: FC<IClassementProps> = ({
  podiumHeight,
  podiumIconSize,
  podiumNumberFontSize,
  podiumPadding,
  podiumTextFontSize,
  podiumGap,
  listItemTextFontSize,
  listItemIconSize,
  listItemPadding,
  podiumBorderLeftSize,
  listItemBorderRadius,
  listItemGap,
}) => {
  const topThrees = rankingDataList.slice(0, 3);
  const others = rankingDataList.slice(3);

  return (
    <Box sx={classementListWrapperStyle}>
      <Box flexShrink={0} height={podiumHeight}>
        <Box sx={podiumStyle} mb={listItemGap} gap={podiumGap}>
          {[1, 0, 2].map(
            index =>
              topThrees[index] && (
                <Box sx={topCardStyle} key={crypto.randomUUID()}>
                  <TopCard
                    position={topThrees[index].currentPosition}
                    score={topThrees[index].currentScore}
                    username={topThrees[index].username}
                    color={topThrees[index]?.color ?? "transparent"}
                    podiumIconSize={podiumIconSize}
                    podiumTextFontSize={podiumTextFontSize}
                    podiumNumberFontSize={podiumNumberFontSize}
                    podiumPadding={podiumPadding}
                    podiumBorderLeftSize={podiumBorderLeftSize}
                    borderRadius={listItemBorderRadius}
                  />
                </Box>
              ),
          )}
        </Box>
      </Box>

      <Box sx={otherRankingListStyle}>
        <ListRankingWrapper listItemGap={listItemGap}>
          {others.map(item => (
            <RankItem
              key={item.id}
              rank={item}
              listItemTextFontSize={listItemTextFontSize}
              listItemIconSize={listItemIconSize}
              listItemPadding={listItemPadding}
              borderLeftSize={podiumBorderLeftSize}
              borderRadius={listItemBorderRadius}
            />
          ))}
        </ListRankingWrapper>
      </Box>
    </Box>
  );
};
