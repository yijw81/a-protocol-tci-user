<script setup lang="ts">
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import type { HTMLAttributes } from 'vue'
import { TCIResult, type tciRecord } from '@/types/TCI'
import { useI18n } from 'vue-i18n'
import { dateFormatter } from '@/utils'
import { dateFormatter2 } from '@/utils/dateFormatter'

const { t } = useI18n()

interface Props {
  tciRecords: tciRecord[]
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()

function getTCIStateString(state: TCIResult) {
  switch (state) {
    case TCIResult.GOOD:
      return t('common.good')
    case TCIResult.CAUTION:
      return t('common.caution')
    case TCIResult.WARNING:
      return t('common.warning')
    default:
      return ''
  }
}
</script>
<template>
  <Table :class="props.class">
    <TableHeader>
      <TableRow class="border-none bg-green-1 hover:bg-green-1">
        <TableHead class="py-[9.5px] text-sm text-black-11 font-semibold">{{
          $t('common.receiptDate')
        }}</TableHead>
        <TableHead
          class="py-[9.5px] text-sm text-black-11 font-semibold border-l border-black-03"
          >{{ $t('tci.score') }}</TableHead
        >
        <TableHead class="py-[9.5px] text-sm text-text-05 font-semibold border-l border-black-03">{{
          $t('tci.beforeCleaning')
        }}</TableHead>
        <TableHead
          class="py-[9.5px] text-sm text-black-11 font-semibold border-l border-black-03"
          >{{ $t('tci.score') }}</TableHead
        >
        <TableHead class="py-[9.5px] text-sm text-text-06 font-semibold border-l border-black-03">{{
          $t('tci.afterCleaning')
        }}</TableHead>
        <TableHead
          class="py-[9.5px] text-sm text-black-11 font-semibold border-l border-black-03 text-left"
          >{{ $t('common.cc') }}</TableHead
        >
        <TableHead
          class="py-[9.5px] text-sm text-black-11 font-semibold border-l border-black-03 text-left"
          >{{ $t('common.memo') }}</TableHead
        >
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow
        class="text-black-08 bg-white text-sm"
        v-for="(record, index) in props.tciRecords"
        :key="index"
      >
        <TableCell class="text-sm text-black-08 w-[116px]">{{
          dateFormatter(new Date(record.date))
        }}</TableCell>
        <TableCell class="text-sm text-black-08 w-[116px] border-l border-black-03"
          >{{ record.beforeCleaningScore.score }} ({{
            getTCIStateString(record.beforeCleaningScore.state)
          }})</TableCell
        >
        <TableCell class="text-sm text-black-08 w-[288px] p-0 border-l border-black-03">
          <div class="flex items-center divide-x divide-black-03 h-10">
            <span class="text-sm text-black-08 flex-1"
              >{{ record.beforeCleaning.photoGrapher.name }} ({{
                dateFormatter2(new Date(record.beforeCleaning.photoDate))
              }})</span
            >
            <span class="text-sm text-black-08 flex-1"
              >{{ record.beforeCleaning.analyzer.name }}({{
                dateFormatter2(new Date(record.beforeCleaning.analysisDate))
              }})</span
            >
          </div>
        </TableCell>
        <TableCell class="text-sm text-black-08 w-[116px] border-l border-black-03"
          >{{ record.afterCleaningScore.score }} ({{
            getTCIStateString(record.afterCleaningScore.state)
          }})</TableCell
        >
        <TableCell class="text-sm text-black-08 w-[288px] p-0 border-l border-black-03">
          <div class="flex items-center divide-x divide-black-03 h-10">
            <span class="text-sm text-black-08 flex-1"
              >{{ record.afterCleaning.photoGrapher.name }} ({{
                dateFormatter2(new Date(record.afterCleaning.photoDate))
              }})</span
            >
            <span class="text-sm text-black-08 flex-1"
              >{{ record.afterCleaning.analyzer.name }}({{
                dateFormatter2(new Date(record.afterCleaning.analysisDate))
              }})</span
            >
          </div>
        </TableCell>
        <TableCell class="text-sm text-black-08 border-l border-black-03 text-left">{{
          record.cc
        }}</TableCell>
        <TableCell class="text-sm text-black-08 border-l border-black-03 text-left">{{
          record.memo
        }}</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</template>
